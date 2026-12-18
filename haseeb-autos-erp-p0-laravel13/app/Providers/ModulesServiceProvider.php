<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;

/**
 * Auto-mounts routes.php from all 15 Canonical AM-04 Modules (AM-20)
 * + conditionally mounts isolated Super Ghost routes ONLY when enabled.
 */
final class ModulesServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        foreach ((array) config('erp.canonical_modules', []) as $module) {
            $routeFile = app_path("Modules/{$module}/routes.php");
            if (is_file($routeFile)) {
                Route::middleware('api')->prefix('api')->group($routeFile);
            }
        }

        if (config('erp.super_ghost.enabled', false) && is_file(base_path('routes/ghost.php'))) {
            Route::group([], base_path('routes/ghost.php'));
        }
    }
}
