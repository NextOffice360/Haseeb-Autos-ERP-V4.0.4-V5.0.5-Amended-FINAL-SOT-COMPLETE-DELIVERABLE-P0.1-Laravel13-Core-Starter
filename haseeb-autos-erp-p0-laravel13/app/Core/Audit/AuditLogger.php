<?php

declare(strict_types=1);

namespace App\Core\Audit;

use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * R-6 / H-3 / AM-27 Fix: Truly Hash-Chained Immutable ULID Audit Logger.
 * Every record chains to prev_hash_sha256 of the previous audit row for the same business_id.
 * Verified via `php artisan erp:audit:verify-chain`.
 */
final class AuditLogger
{
    public const string GENESIS_HASH = '0000000000000000000000000000000000000000000000000000000000000000';

    public function record(
        int $businessId,
        string $actionType,
        string $entityType,
        string $entityUlid,
        array $before = [],
        array $after = [],
        ?string $reason = null,
    ): string {
        return DB::transaction(function () use ($businessId, $actionType, $entityType, $entityUlid, $before, $after, $reason): string {
            $eventUlid = (string) Str::ulid();
            $payload = ['before' => $before, 'after' => $after, 'reason' => $reason];
            $payloadJson = json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

            $last = DB::table('audit_events')
                ->where('business_id', $businessId)
                ->orderByDesc('audit_id')
                ->lockForUpdate()
                ->first(['record_hash_sha256', 'chain_seq']);

            $prevHash = $last !== null ? (string) $last->record_hash_sha256 : self::GENESIS_HASH;
            $chainSeq = $last !== null ? ((int) $last->chain_seq) + 1 : 1;

            $recordHash = self::computeHash($businessId, $chainSeq, $prevHash, $eventUlid, $actionType, $entityType, $entityUlid, $payloadJson);

            DB::table('audit_events')->insert([
                'business_id' => $businessId,
                'chain_seq' => $chainSeq,
                'ulid' => $eventUlid,
                'request_ulid' => (string) Context::get('request_ulid', $eventUlid),
                'actor_user_id' => Context::get('actor_user_id'),
                'actor_type' => (string) Context::get('actor_type', 'user'),
                'action_type' => $actionType,
                'entity_type' => $entityType,
                'entity_ulid' => $entityUlid,
                'payload_json' => $payloadJson,
                'prev_hash_sha256' => $prevHash,
                'record_hash_sha256' => $recordHash,
                'occurred_at' => now('UTC'),
            ]);

            return $eventUlid;
        });
    }

    public static function computeHash(
        int $businessId,
        int $chainSeq,
        string $prevHash,
        string $eventUlid,
        string $actionType,
        string $entityType,
        string $entityUlid,
        string $payloadJson,
    ): string {
        return hash('sha256', implode('|', [
            $businessId,
            $chainSeq,
            $prevHash,
            $eventUlid,
            $actionType,
            $entityType,
            $entityUlid,
            $payloadJson,
        ]));
    }

    /**
     * Verifies the complete SHA-256 hash chain for a tenant. Returns list of tampered audit_ids.
     *
     * @return array{valid: bool, checked: int, broken_audit_ids: list<int>}
     */
    public function verifyChain(int $businessId): array
    {
        $rows = DB::table('audit_events')
            ->where('business_id', $businessId)
            ->orderBy('chain_seq')
            ->get();

        $expectedPrev = self::GENESIS_HASH;
        $broken = [];

        foreach ($rows as $row) {
            $recomputed = self::computeHash(
                (int) $row->business_id,
                (int) $row->chain_seq,
                (string) $row->prev_hash_sha256,
                (string) $row->ulid,
                (string) $row->action_type,
                (string) $row->entity_type,
                (string) $row->entity_ulid,
                (string) $row->payload_json,
            );

            if ($row->prev_hash_sha256 !== $expectedPrev || ! hash_equals((string) $row->record_hash_sha256, $recomputed)) {
                $broken[] = (int) $row->audit_id;
            }
            $expectedPrev = (string) $row->record_hash_sha256;
        }

        return [
            'valid' => $broken === [],
            'checked' => $rows->count(),
            'broken_audit_ids' => $broken,
        ];
    }
}
