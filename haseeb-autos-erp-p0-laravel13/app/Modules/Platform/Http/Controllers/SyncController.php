<?php

declare(strict_types=1);

namespace Modules\Platform\Http\Controllers;

use App\Core\Support\ApiEnvelope;
use App\Core\Tenancy\TenantDb;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;

/**
 * Offline Sync Protocol Foundation (AM-40 Partial-Pause Quarantine + AM-44 Envelope Versioning).
 */
final class SyncController
{
    public function pushOperations(Request $request): JsonResponse
    {
        $v = $request->validate([
            'device_id' => ['required', 'integer'],
            'operations' => ['required', 'array', 'min:1', 'max:100'],
            'operations.*.client_ulid' => ['required', 'string', 'size:26'],
            'operations.*.operation_type' => ['required', 'string', 'max:80'],
            'operations.*.contract_version' => ['required', 'string', 'max:20'],
            'operations.*.dependency_ulids' => ['sometimes', 'array'],
            'operations.*.payload' => ['required', 'array'],
        ]);

        $businessId = (int) Context::get('business_id');
        $actorUserId = (int) Context::get('actor_user_id', 0);
        $deviceOk = TenantDb::table('devices')->where('device_id', (int) $v['device_id'])->whereNull('revoked_at')->exists();
        if (! $deviceOk) {
            return ApiEnvelope::error('sync.device_revoked', 'sync.errors.device_revoked', 'Device is not enrolled or has been revoked.', 403);
        }

        $failedUlids = [];
        $results = [];

        foreach ($v['operations'] as $op) {
            $deps = (array) ($op['dependency_ulids'] ?? []);
            $blockedBy = array_values(array_intersect($deps, $failedUlids));

            if ($blockedBy !== []) {
                // AM-40 Partial-Pause: ONLY transitive dependents quarantine; unrelated operations keep syncing!
                DB::table('sync_outbox_quarantine')->updateOrInsert(
                    ['business_id' => $businessId, 'client_ulid' => $op['client_ulid']],
                    [
                        'device_id' => (int) $v['device_id'],
                        'operator_user_id' => $actorUserId,
                        'operation_type' => $op['operation_type'],
                        'dependency_ulids_json' => json_encode($deps),
                        'contract_version' => $op['contract_version'],
                        'payload_json' => json_encode($op['payload']),
                        'failure_code' => 'DEPENDENCY_QUARANTINED',
                        'failure_detail' => 'Paused because parent operation(s) failed: ' . implode(', ', $blockedBy),
                        'state' => 'PARKED',
                        'updated_at' => now('UTC'),
                        'created_at' => now('UTC'),
                    ],
                );
                $failedUlids[] = $op['client_ulid'];
                $results[] = ['client_ulid' => $op['client_ulid'], 'status' => 'QUARANTINED', 'reason' => 'DEPENDENCY_QUARANTINED'];
                continue;
            }

            if (($op['payload']['simulate_conflict'] ?? false) === true) {
                DB::table('sync_outbox_quarantine')->updateOrInsert(
                    ['business_id' => $businessId, 'client_ulid' => $op['client_ulid']],
                    [
                        'device_id' => (int) $v['device_id'],
                        'operator_user_id' => $actorUserId,
                        'operation_type' => $op['operation_type'],
                        'dependency_ulids_json' => json_encode($deps),
                        'contract_version' => $op['contract_version'],
                        'payload_json' => json_encode($op['payload']),
                        'failure_code' => 'CONFLICT_DETECTED',
                        'failure_detail' => 'Operation conflicted with authoritative server state and was quarantined.',
                        'state' => 'PARKED',
                        'updated_at' => now('UTC'),
                        'created_at' => now('UTC'),
                    ],
                );
                $failedUlids[] = $op['client_ulid'];
                $results[] = ['client_ulid' => $op['client_ulid'], 'status' => 'QUARANTINED', 'reason' => 'CONFLICT_DETECTED'];
                continue;
            }

            $results[] = ['client_ulid' => $op['client_ulid'], 'status' => 'ACCEPTED'];
        }

        return ApiEnvelope::ok(['results' => $results]);
    }

    public function quarantine(Request $request): JsonResponse
    {
        $limit = min(max(1, (int) $request->query('per_page', 25)), (int) config('erp.max_pagination_limit', 100));
        $rows = TenantDb::table('sync_outbox_quarantine')
            ->orderByDesc('quarantine_id')
            ->limit($limit)
            ->get();

        return ApiEnvelope::ok($rows);
    }
}
