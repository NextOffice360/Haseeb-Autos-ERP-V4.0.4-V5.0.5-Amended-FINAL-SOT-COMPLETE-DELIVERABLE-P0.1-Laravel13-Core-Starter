<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

// Messaging Module Routes (AM-04 / AM-20) — Ready for Phase P2–P8 endpoints
Route::prefix('v1/messaging')->group(static function (): void {
    // Module endpoints register here behind ResolveTenantContext + Policies
});
