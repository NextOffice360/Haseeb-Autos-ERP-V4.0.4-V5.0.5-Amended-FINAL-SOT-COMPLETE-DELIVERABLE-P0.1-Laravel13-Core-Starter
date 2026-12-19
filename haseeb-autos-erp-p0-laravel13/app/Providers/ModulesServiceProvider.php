<?php

declare(strict_types=1);

namespace App\Providers;

use App\Http\Middleware\PropagateUlidTrace;
use App\Http\Middleware\ResolveLocaleAndDisplayMode;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;

/**
 * R-9 / M-4 Fix: Automatically attaches PropagateUlidTrace + ResolveLocaleAndDisplayMode
 * to ALL 15 canonical module API route groups.
 */
final class ModulesServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        foreach ((array) config('erp.canonical_modules', []) as $module) {
            $routeFile = app_path("Modules/{$module}/routes.php");
            if (is_file($routeFile)) {
                Route::middleware(['api', PropagateUlidTrace::class, ResolveLocaleAndDisplayMode::class])
                    ->prefix('api')
                    ->group($routeFile);
            }
        }

        if (config('erp.super_ghost.enabled', false) && is_file(base_path('routes/ghost.php'))) {
            Route::group([], base_path('routes/ghost.php'));
        }
    }
}
