<?php

declare(strict_types=1);

namespace App\SuperGhost\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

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
