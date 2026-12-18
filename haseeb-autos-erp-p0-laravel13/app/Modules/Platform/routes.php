<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use Modules\Platform\Http\Controllers\HealthAndCapabilitiesController;
use Modules\Platform\Http\Controllers\LocaleBundleController;

Route::prefix('v1')->group(static function (): void {
    Route::get('/health', [HealthAndCapabilitiesController::class, 'health']);
    Route::get('/locales/{locale}/bundle', [LocaleBundleController::class, 'show']);
});
