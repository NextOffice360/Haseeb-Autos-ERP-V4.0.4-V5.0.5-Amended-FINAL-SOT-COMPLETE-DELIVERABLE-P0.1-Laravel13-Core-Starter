<?php

declare(strict_types=1);

use App\SuperGhost\Middleware\ZeroEnumeration404Middleware;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Str;

Route::prefix((string) config('erp.super_ghost.route_prefix', '__ghost_disabled__'))
    ->middleware([ZeroEnumeration404Middleware::class])
    ->group(static function (): void {
        Route::get('/ping', static function () {
            $eventUlid = (string) Str::ulid();
            $last = DB::table('ghost_audit_worm')->orderByDesc('worm_id')->first(['record_hash_sha256']);
            $prev = $last !== null ? (string) $last->record_hash_sha256 : str_repeat('0', 64);
            $payloadJson = json_encode(['action' => 'ping'], JSON_THROW_ON_ERROR);
            $hash = hash('sha256', "{$prev}|{$eventUlid}|ghost.ping|{$payloadJson}");

            DB::table('ghost_audit_worm')->insert([
                'event_ulid' => $eventUlid,
                'ghost_id' => 1,
                'action_type' => 'ghost.ping',
                'target_business_id' => null,
                'reason_text' => 'Owner health probe',
                'payload_json' => $payloadJson,
                'prev_hash_sha256' => $prev,
                'record_hash_sha256' => $hash,
                'occurred_at' => now('UTC'),
            ]);

            return response()->json(['status' => 'ghost_ok', 'worm_ulid' => $eventUlid]);
        });
    });
