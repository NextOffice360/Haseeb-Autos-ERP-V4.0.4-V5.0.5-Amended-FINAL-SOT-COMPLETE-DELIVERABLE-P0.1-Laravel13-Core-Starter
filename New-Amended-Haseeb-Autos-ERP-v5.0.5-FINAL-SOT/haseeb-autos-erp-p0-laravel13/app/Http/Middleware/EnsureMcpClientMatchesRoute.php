<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * R-2 / C-2 Fix: Ensures the Bearer key authenticating `/mcp/client/{clientUlid}` strictly matches `{clientUlid}`.
 */
final class EnsureMcpClientMatchesRoute
{
    public function handle(Request $request, Closure $next): Response
    {
        $routeUlid = (string) $request->route('clientUlid', '');
        $tokenUlid = (string) $request->attributes->get('api_client.ulid', '');

        if ($routeUlid === '' || $tokenUlid === '' || ! hash_equals($routeUlid, $tokenUlid)) {
            return ApiEnvelope::error(
                code: 'mcp.client_route_mismatch',
                messageKey: 'mcp.errors.client_mismatch',
                message: 'API client key does not match this virtual MCP endpoint.',
                status: 403,
            );
        }

        return $next($request);
    }
}
