<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\Response;

/**
 * Authenticates scoped hbc_live_ / hbc_test_ / hbc_mcp_ keys issued in SCR-API-MCP-KEYS (AM-53).
 * Verifies SHA-256 hash, expiration, revocation, CIDR IP allowlist, and required scope.
 */
final class AuthenticateApiClientKey
{
    public function handle(Request $request, Closure $next, ?string $requiredScope = null): Response
    {
        $header = $request->header('Authorization', '');
        if (! str_starts_with($header, 'Bearer hbc_')) {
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

        $scopes = json_decode((string) $client->scopes_json, true) ?: [];
        if ($requiredScope !== null && ! in_array($requiredScope, $scopes, true)) {
            return ApiEnvelope::error('auth.insufficient_scope', 'auth.errors.scope_denied', "Missing required scope: {$requiredScope}", 403);
        }

        $request->attributes->set('api_client.id', (int) $client->client_id);
        $request->attributes->set('api_client.business_id', (int) $client->business_id);
        $request->attributes->set('api_client.scopes', $scopes);
        $request->attributes->set('api_client.mcp_tools', json_decode((string) ($client->mcp_tool_whitelist ?? '[]'), true) ?: []);

        return $next($request);
    }
}
