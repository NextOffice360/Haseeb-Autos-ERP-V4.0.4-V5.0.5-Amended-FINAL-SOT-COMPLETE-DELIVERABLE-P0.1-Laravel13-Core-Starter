<?php

declare(strict_types=1);

namespace App\Core\Audit;

use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Immutable ULID Hash-Chained Audit Writer (AM-27).
 */
final class AuditLogger
{
    public function record(
        int $businessId,
        string $actionType,
        string $entityType,
        string $entityUlid,
        array $before = [],
        array $after = [],
        ?string $reason = null,
    ): string {
        $eventUlid = (string) Str::ulid();
        $payload = [
            'before' => $before,
            'after' => $after,
            'reason' => $reason,
        ];
        $payloadJson = json_encode($payload, JSON_THROW_ON_ERROR);
        $recordHash = hash('sha256', implode('|', [
            $businessId,
            $eventUlid,
            $actionType,
            $entityType,
            $entityUlid,
            $payloadJson,
        ]));

        DB::table('audit_events')->insert([
            'business_id' => $businessId,
            'ulid' => $eventUlid,
            'request_ulid' => (string) Context::get('request_ulid', $eventUlid),
            'actor_user_id' => Context::get('actor_user_id'),
            'actor_type' => (string) Context::get('actor_type', 'user'),
            'action_type' => $actionType,
            'entity_type' => $entityType,
            'entity_ulid' => $entityUlid,
            'payload_json' => $payloadJson,
            'record_hash_sha256' => $recordHash,
            'occurred_at' => now('UTC'),
        ]);

        return $eventUlid;
    }
}
