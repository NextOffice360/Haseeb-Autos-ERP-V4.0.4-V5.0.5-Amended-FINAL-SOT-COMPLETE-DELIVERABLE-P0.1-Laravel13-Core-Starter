<?php

declare(strict_types=1);

namespace App\Core\Outbox;

use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Transactional Outbox Event Publisher (Backend PRD Part 7 + AM-44).
 * MUST be invoked inside the exact same DB transaction as the business mutation.
 */
final class OutboxPublisher
{
    public function publish(int $businessId, string $eventType, array $payload, string $schemaVersion = '1.0'): string
    {
        $eventUlid = (string) Str::ulid();

        DB::table('domain_outbox_events')->insert([
            'business_id' => $businessId,
            'branch_id' => Context::get('branch_id'),
            'ulid' => $eventUlid,
            'event_type' => $eventType,
            'schema_version' => $schemaVersion,
            'correlation_ulid' => (string) Context::get('request_ulid', $eventUlid),
            'actor_user_id' => Context::get('actor_user_id'),
            'payload_json' => json_encode($payload, JSON_THROW_ON_ERROR),
            'status' => 'PENDING',
            'occurred_at' => now('UTC'),
        ]);

        return $eventUlid;
    }
}
