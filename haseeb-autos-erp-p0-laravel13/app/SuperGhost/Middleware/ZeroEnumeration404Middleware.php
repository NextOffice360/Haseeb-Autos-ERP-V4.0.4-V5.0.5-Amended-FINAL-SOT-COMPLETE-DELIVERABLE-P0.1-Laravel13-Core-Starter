<?php

declare(strict_types=1);

namespace App\SuperGhost\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * AM-52 Super Ghost Layer-2 Zero-Enumeration Masking.
 * Any unauthorized request lacking mTLS edge verification returns byte-identical 404 Not Found
 * — NEVER 401, 403, or a login page reveal.
 */
final class ZeroEnumeration404Middleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! config('erp.super_ghost.enabled', false)) {
            abort(404);
        }

        $headerName = (string) config('erp.super_ghost.required_edge_header', 'X-HBC-Ghost-Edge-Verified');
        if ($request->header($headerName) !== '1') {
            abort(404);
        }

        return $next($request);
    }
}
