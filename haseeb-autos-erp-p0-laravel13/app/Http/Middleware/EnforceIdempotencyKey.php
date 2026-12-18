<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use Closure;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/**
 * AM-25 & AM-44 INSERT-First Atomic Idempotency Middleware.
 * - First request atomically INSERTs status='in_progress'
 * - Duplicate while in_progress -> 409 idempotency.in_progress + Retry-After
 * - Duplicate with different payload hash -> 409 idempotency.key_reused_with_different_payload
 * - Duplicate after completed -> exact stored JSON response replayed
 */
final class EnforceIdempotencyKey
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! in_array($request->method(), ['POST', 'PUT', 'PATCH'], true)) {
            return $next($request);
        }

        $key = $request->header('Idempotency-Key');
        $businessId = Context::get('business_id');
        if (! is_string($key) || $key === '' || $businessId === null) {
            return $next($request);
        }

        $requestHash = hash('sha256', $request->method() . '|' . $request->path() . '|' . $request->getContent());
        $contractVersion = (string) $request->header('X-Contract-Version', '1.0');
        $clientSchemaVersion = (string) $request->header('X-Client-Schema-Version', '1.0');

        try {
            DB::table('idempotency_keys')->insert([
                'ulid' => (string) Str::ulid(),
                'business_id' => (int) $businessId,
                'idempotency_key' => $key,
                'request_hash' => $requestHash,
                'status' => 'in_progress',
                'issuer_type' => (string) Context::get('actor_type', 'session'),
                'issuer_id' => Context::get('actor_user_id'),
                'contract_version' => $contractVersion,
                'client_schema_version' => $clientSchemaVersion,
                'stored_status' => 0,
                'stored_response_json' => json_encode([]),
                'created_at' => now('UTC'),
                'expires_at' => now('UTC')->addDays(7),
            ]);
        } catch (UniqueConstraintViolationException) {
            $existing = DB::table('idempotency_keys')
                ->where('business_id', (int) $businessId)
                ->where('idempotency_key', $key)
                ->first();

            if ($existing === null) {
                throw new \RuntimeException('Idempotency race failed to read existing key.');
            }

            if ($existing->request_hash !== $requestHash) {
                return ApiEnvelope::error(
                    code: 'idempotency.key_reused_with_different_payload',
                    messageKey: 'sync.errors.idempotency_mismatch',
                    message: 'Idempotency key was already used with a different request payload.',
                    status: 409,
                );
            }

            if ($existing->status === 'in_progress') {
                return ApiEnvelope::error(
                    code: 'idempotency.in_progress',
                    messageKey: 'sync.errors.idempotency_in_progress',
                    message: 'An identical request is currently in progress. Please retry shortly.',
                    status: 409,
                    headers: ['Retry-After' => '2'],
                );
            }

            return response(
                (string) $existing->stored_response_json,
                (int) $existing->stored_status,
                ['Content-Type' => 'application/json', 'X-Idempotency-Replayed' => 'true'],
            );
        }

        $response = $next($request);

        DB::table('idempotency_keys')
            ->where('business_id', (int) $businessId)
            ->where('idempotency_key', $key)
            ->update([
                'status' => 'completed',
                'stored_status' => $response->getStatusCode(),
                'stored_response_json' => $response->getContent() ?: '{}',
            ]);

        return $response;
    }
}
