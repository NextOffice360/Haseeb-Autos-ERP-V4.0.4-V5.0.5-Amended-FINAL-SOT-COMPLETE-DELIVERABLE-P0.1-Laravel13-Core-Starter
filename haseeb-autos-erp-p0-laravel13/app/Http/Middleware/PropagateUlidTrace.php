<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/**
 * End-to-End ULID Trace Middleware (ADOPT-01).
 */
final class PropagateUlidTrace
{
    public function handle(Request $request, Closure $next): Response
    {
        $ulid = $request->header('X-Request-ULID');
        if (! is_string($ulid) || strlen($ulid) !== 26) {
            $ulid = (string) Str::ulid();
        }

        Context::add('request_ulid', $ulid);
        $response = $next($request);
        $response->headers->set('X-Request-ULID', $ulid);

        return $response;
    }
}
