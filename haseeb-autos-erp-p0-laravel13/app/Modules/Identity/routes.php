<?php

declare(strict_types=1);

use App\Http\Middleware\AuthenticateApiClientKey;
use App\Http\Middleware\EnforceIdempotencyKey;
use App\Http\Middleware\ResolveTenantContext;
use Illuminate\Support\Facades\Route;
use Modules\Identity\Http\Controllers\ApiClientController;

Route::prefix('v1/api-clients')
    ->middleware([AuthenticateApiClientKey::class, ResolveTenantContext::class])
    ->group(static function (): void {
        Route::get('/', [ApiClientController::class, 'index']);
        Route::post('/', [ApiClientController::class, 'store'])->middleware(EnforceIdempotencyKey::class);
        Route::post('/{ulid}/revoke', [ApiClientController::class, 'revoke']);
    });
