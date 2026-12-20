<?php

declare(strict_types=1);

use App\Http\Middleware\AuthenticateSanctumOrApiKey;
use App\Http\Middleware\EnforceIdempotencyKey;
use App\Http\Middleware\ResolveTenantContext;
use Illuminate\Support\Facades\Route;
use Modules\Identity\Http\Controllers\ApiClientController;
use Modules\Identity\Http\Controllers\AuthController;

Route::prefix('v1')->group(static function (): void {
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::middleware(['auth:sanctum', ResolveTenantContext::class])->group(static function (): void {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::post('/devices/enroll', [AuthController::class, 'enrollDevice'])->middleware(EnforceIdempotencyKey::class);
    });

    Route::prefix('/api-clients')
        ->middleware([AuthenticateSanctumOrApiKey::class, ResolveTenantContext::class])
        ->group(static function (): void {
            Route::get('/', [ApiClientController::class, 'index']);
            Route::post('/', [ApiClientController::class, 'store'])->middleware(EnforceIdempotencyKey::class);
            Route::post('/{ulid}/revoke', [ApiClientController::class, 'revoke']);
        });
});
