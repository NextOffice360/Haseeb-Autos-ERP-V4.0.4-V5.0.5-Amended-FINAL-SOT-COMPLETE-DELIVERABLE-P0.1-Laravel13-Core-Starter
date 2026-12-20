<?php

declare(strict_types=1);

namespace App\Core\Outbox;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

/**
 * R-7 / M-1 Fix: Transactional Outbox Drainer with HMAC-SHA256 Signing, Exponential Backoff & Dead-Letter Queue.
 * Cron-safe for Profile 1 Shared Hosting (`php artisan erp:outbox:process --limit=100`).
 */
final class OutboxDrainerService
{
    /**
     * @return array{processed: int, delivered: int, retried: int, dead_lettered: int}
     */
    public function drain(int $limit = 100): array
    {
        $now = now('UTC');
        $events = DB::table('domain_outbox_events')
            ->whereIn('status', ['PENDING', 'RETRYING'])
            ->where('next_attempt_at', '<=', $now)
            ->orderBy('outbox_id')
            ->limit($limit)
            ->get();

        $stats = ['processed' => 0, 'delivered' => 0, 'retried' => 0, 'dead_lettered' => 0];

        foreach ($events as $event) {
            $stats['processed']++;
            $endpoints = DB::table('webhook_endpoints')
                ->where('business_id', (int) $event->business_id)
                ->where('is_active', true)
                ->get();

            $deliveryFailed = false;
            $lastError = null;

            foreach ($endpoints as $ep) {
                $subscribed = json_decode((string) $ep->events_json, true) ?: [];
                if (! in_array('*', $subscribed, true) && ! in_array($event->event_type, $subscribed, true)) {
                    continue;
                }

                $envelope = json_encode([
                    'event_id' => $event->ulid,
                    'event_type' => $event->event_type,
                    'schema_version' => $event->schema_version,
                    'business_id' => (int) $event->business_id,
                    'correlation_ulid' => $event->correlation_ulid,
                    'occurred_at' => $event->occurred_at,
                    'payload' => json_decode((string) $event->payload_json, true),
                ], JSON_THROW_ON_ERROR);

                $ts = (string) time();
                $sig = hash_hmac('sha256', "{$ts}.{$envelope}", (string) $ep->signing_secret);

                try {
                    $resp = Http::timeout(5)
                        ->withHeaders([
                            'Content-Type' => 'application/json',
                            'X-HBC-Signature' => "t={$ts},v1={$sig}",
                            'X-Request-ULID' => (string) $event->correlation_ulid,
                        ])
                        ->withBody($envelope, 'application/json')
                        ->post((string) $ep->target_url);

                    if (! $resp->successful()) {
                        $deliveryFailed = true;
                        $lastError = "HTTP {$resp->status()} from {$ep->target_url}";
                    }
                } catch (\Throwable $e) {
                    $deliveryFailed = true;
                    $lastError = $e->getMessage();
                }
            }

            if (! $deliveryFailed) {
                DB::table('domain_outbox_events')
                    ->where('outbox_id', $event->outbox_id)
                    ->update([
                        'status' => 'DELIVERED',
                        'attempts' => ((int) $event->attempts) + 1,
                        'delivered_at' => now('UTC'),
                        'last_error' => null,
                    ]);
                $stats['delivered']++;
                continue;
            }

            $attempts = ((int) $event->attempts) + 1;
            $maxAttempts = (int) $event->max_attempts;

            if ($attempts >= $maxAttempts) {
                DB::transaction(static function () use ($event, $attempts, $lastError): void {
                    DB::table('domain_outbox_events')
                        ->where('outbox_id', $event->outbox_id)
                        ->update([
                            'status' => 'DEAD_LETTER',
                            'attempts' => $attempts,
                            'last_error' => $lastError,
                        ]);

                    DB::table('dead_letter_events')->insert([
                        'business_id' => (int) $event->business_id,
                        'ulid' => (string) Str::ulid(),
                        'source_outbox_ulid' => (string) $event->ulid,
                        'event_type' => (string) $event->event_type,
                        'payload_json' => (string) $event->payload_json,
                        'failure_reason' => (string) $lastError,
                        'attempts' => $attempts,
                        'dead_lettered_at' => now('UTC'),
                    ]);
                });
                $stats['dead_lettered']++;
            } else {
                $backoffSeconds = (int) (30 * (2 ** ($attempts - 1)));
                DB::table('domain_outbox_events')
                    ->where('outbox_id', $event->outbox_id)
                    ->update([
                        'status' => 'RETRYING',
                        'attempts' => $attempts,
                        'next_attempt_at' => now('UTC')->addSeconds($backoffSeconds),
                        'last_error' => $lastError,
                    ]);
                $stats['retried']++;
            }
        }

        return $stats;
    }
}
