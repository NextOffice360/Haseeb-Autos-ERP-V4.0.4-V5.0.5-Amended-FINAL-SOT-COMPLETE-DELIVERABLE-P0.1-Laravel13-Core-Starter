<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * R-1 / C-1 Fix: Mandatory MCP 2026-07-28 Origin Header Validation (Anti-DNS-Rebinding).
 * Rejects any Streamable HTTP MCP request with a non-allowlisted Origin header with HTTP 403.
 */
final class ValidateMcpOrigin
{
    public function handle(Request $request, Closure $next): Response
    {
        $origin = $request->header('Origin');
        $allowed = (array) config('erp.mcp.allowed_origins', []);

        // Browser/web requests MUST present a strictly allowlisted Origin.
        // Non-browser native CLI/server clients without an Origin header are allowed ONLY if carrying a valid Bearer token.
        if ($origin !== null && $origin !== '') {
            if (! in_array($origin, $allowed, true)) {
                return ApiEnvelope::error(
                    code: 'mcp.origin_forbidden',
                    messageKey: 'mcp.errors.origin_rejected',
                    message: 'Origin header is not permitted to access this MCP endpoint.',
                    status: 403,
                );
            }
        } elseif (! $request->hasHeader('Authorization')) {
            return ApiEnvelope::error(
                code: 'mcp.origin_or_auth_required',
                messageKey: 'mcp.errors.origin_required',
                message: 'Valid Origin header or Bearer authorization is required for MCP access.',
                status: 403,
            );
        }

        return $next($request);
    }
}
