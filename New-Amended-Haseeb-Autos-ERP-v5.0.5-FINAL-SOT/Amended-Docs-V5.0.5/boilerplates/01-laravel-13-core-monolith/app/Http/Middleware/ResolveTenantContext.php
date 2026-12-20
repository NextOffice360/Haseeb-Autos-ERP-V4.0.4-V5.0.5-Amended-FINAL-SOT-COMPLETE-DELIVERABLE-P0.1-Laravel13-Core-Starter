<?php
declare(strict_types=1);
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Octane-safe request-scoped tenant resolver (AM-16, AM-38).
 * Works uniformly for Sanctum __Host- web sessions, Offline Device PATs (AM-39),
 * OAuth 2.1 tokens (RFC 8707), and scoped SCR-API-MCP-KEYS API clients.
 */
final class ResolveTenantContext
{
    public function handle(Request $request, Closure $next): Response
    {
        $principal = $request->user();
        if ($principal === null || empty($principal->business_id)) {
            abort(401, 'Authenticated tenant context required.');
        }

        $request->attributes->set('tenant.business_id', (int) $principal->business_id);
        $request->attributes->set('tenant.db_connection', $principal->business->db_connection_name ?? 'shared_primary');

        return $next($request);
    }
}
