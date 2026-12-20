<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * Dual-Auth Gate (FIX-1 / R-4 / R-5):
 * - If `Authorization: Bearer hbc_...` is sent -> delegates to AuthenticateApiClientKey (hash, expiry, IP CIDR 403, rate limit 429, scope 403).
 * - Otherwise -> authenticates via Laravel Sanctum (`__Host-` web cookie OR Sanctum Bearer/Device PAT).
 * - Returns 401 if neither succeeds.
 */
final class AuthenticateSanctumOrApiKey
{
    public function __construct(
        private readonly AuthenticateApiClientKey $apiKeyMiddleware,
    ) {}

    public function handle(Request $request, Closure $next, ?string $requiredScope = null): Response
    {
        $header = (string) $request->header('Authorization', '');
        if (str_starts_with($header, 'Bearer hbc_')) {
            return $this->apiKeyMiddleware->handle($request, $next, $requiredScope);
        }

        $user = Auth::guard('sanctum')->user();
        if ($user === null) {
            return ApiEnvelope::error(
                code: 'auth.unauthenticated',
                messageKey: 'auth.errors.unauthenticated',
                message: 'Authentication required (Sanctum session/token or scoped hbc_ API key).',
                status: 401,
            );
        }

        $request->setUserResolver(static fn () => $user);

        return $next($request);
    }
}
