<?php

declare(strict_types=1);

/**
 * R-9 / M-4 Fix: Global API middleware wiring snippet for Laravel 13 bootstrap/app.php.
 * Note: ModulesServiceProvider ALSO attaches PropagateUlidTrace & ResolveLocaleAndDisplayMode
 * directly to all module API route groups so even without editing bootstrap/app.php,
 * every API response is guaranteed to carry X-Request-ULID, meta.request_ulid, and locale!
 */
use App\Http\Middleware\PropagateUlidTrace;
use App\Http\Middleware\ResolveLocaleAndDisplayMode;
use Illuminate\Foundation\Configuration\Middleware;

return static function (Middleware $middleware): void {
    $middleware->api(prepend: [
        PropagateUlidTrace::class,
        ResolveLocaleAndDisplayMode::class,
    ]);
};
