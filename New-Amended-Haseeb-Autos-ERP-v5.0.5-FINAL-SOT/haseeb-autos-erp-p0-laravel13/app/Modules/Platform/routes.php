<?php

declare(strict_types=1);

use App\Http\Middleware\AuthenticateSanctumOrApiKey;
use App\Http\Middleware\EnforceIdempotencyKey;
use App\Http\Middleware\ResolveTenantContext;
use Illuminate\Support\Facades\Route;
use Modules\Platform\Http\Controllers\HealthAndCapabilitiesController;
use Modules\Platform\Http\Controllers\LocaleBundleController;
use Modules\Platform\Http\Controllers\SettingsController;
use Modules\Platform\Http\Controllers\SyncController;

Route::prefix('v1')->group(static function (): void {
    Route::get('/health', [HealthAndCapabilitiesController::class, 'health']);
    Route::get('/locales/{locale}/bundle', [LocaleBundleController::class, 'show']);

    Route::middleware([AuthenticateSanctumOrApiKey::class, ResolveTenantContext::class])->group(static function (): void {
        Route::put('/settings', [SettingsController::class, 'upsert']);
        Route::get('/config-trace', [SettingsController::class, 'trace']);
        Route::post('/sync/operations', [SyncController::class, 'pushOperations'])->middleware(EnforceIdempotencyKey::class);
        Route::get('/sync/quarantine', [SyncController::class, 'quarantine']);
    });
});
