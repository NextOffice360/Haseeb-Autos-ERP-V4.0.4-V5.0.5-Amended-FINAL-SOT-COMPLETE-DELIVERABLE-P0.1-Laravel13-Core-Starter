<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Symfony\Component\HttpFoundation\IpUtils;
use Symfony\Component\HttpFoundation\Response;

/**
 * R-4 / H-1 / H-2 Fix: Authenticates scoped hbc_live_ / hbc_test_ / hbc_mcp_ keys (AM-53).
 * Enforces SHA-256 hash, expiration, revocation, CIDR IP allowlist (403),
 * per-key RateLimiter (429 + Retry-After), and required scope (403).
 * Falls back cleanly to Sanctum guard if a non-hbc_ Bearer token or cookie is presented.
 */
final class AuthenticateApiClientKey
{
    public function handle(Request $request, Closure $next, ?string $requiredScope = null): Response
    {
        $header = (string) $request->header('Authorization', '');
        if (! str_starts_with($header, 'Bearer hbc_')) {
            $user = Auth::guard('sanctum')->user();
            if ($user !== null) {
                $request->setUserResolver(static fn () => $user);
            }

            return $next($request);
        }

        $rawKey = substr($header, 7);
        $hash = hash('sha256', $rawKey);

        $client = DB::table('api_clients')
            ->where('key_hash_sha256', $hash)
            ->whereNull('revoked_at')
            ->first();

        if ($client === null) {
            return ApiEnvelope::error('auth.api_key_invalid', 'auth.errors.api_key_invalid', 'Invalid or revoked API key.', 401);
        }

        if ($client->expires_at !== null && now('UTC')->greaterThan($client->expires_at)) {
            return ApiEnvelope::error('auth.api_key_expired', 'auth.errors.api_key_expired', 'API key has expired.', 401);
        }

        $allowlist = json_decode((string) ($client->ip_allowlist_json ?? '[]'), true) ?: [];
        if ($allowlist !== [] && ! IpUtils::checkIp((string) $request->ip(), $allowlist)) {
            return ApiEnvelope::error(
                code: 'auth.ip_not_allowlisted',
                messageKey: 'auth.errors.ip_forbidden',
                message: 'Your IP address is not permitted to use this API key.',
                status: 403,
            );
        }

        $rateKey = 'api_client:' . $client->ulid;
        $maxPerMin = max(1, (int) ($client->rate_limit_per_min ?? 60));
        if (RateLimiter::tooManyAttempts($rateKey, $maxPerMin)) {
            $retryAfter = max(1, RateLimiter::availableIn($rateKey));

            return ApiEnvelope::error(
                code: 'auth.rate_limit_exceeded',
                messageKey: 'auth.errors.rate_limited',
                message: 'API key rate limit exceeded. Please retry later.',
                status: 429,
                headers: ['Retry-After' => (string) $retryAfter],
            );
        }
        RateLimiter::hit($rateKey, 60);

        $scopes = json_decode((string) $client->scopes_json, true) ?: [];
        if ($requiredScope !== null && ! in_array($requiredScope, $scopes, true)) {
            return ApiEnvelope::error('auth.insufficient_scope', 'auth.errors.scope_denied', "Missing required scope: {$requiredScope}", 403);
        }

        $request->attributes->set('api_client.id', (int) $client->client_id);
        $request->attributes->set('api_client.ulid', (string) $client->ulid);
        $request->attributes->set('api_client.business_id', (int) $client->business_id);
        $request->attributes->set('api_client.scopes', $scopes);
        $request->attributes->set('api_client.mcp_tools', json_decode((string) ($client->mcp_tool_whitelist ?? '[]'), true) ?: []);

        return $next($request);
    }
}
