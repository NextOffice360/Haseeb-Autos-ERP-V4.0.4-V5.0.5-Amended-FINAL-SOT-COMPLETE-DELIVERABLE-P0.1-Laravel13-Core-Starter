<?php

declare(strict_types=1);

use App\SuperGhost\Middleware\ZeroEnumeration404Middleware;
use Illuminate\Support\Facades\Route;

Route::prefix((string) config('erp.super_ghost.route_prefix', '__ghost_disabled__'))
    ->middleware([ZeroEnumeration404Middleware::class])
    ->group(static function (): void {
        Route::get('/ping', static fn () => response()->json(['status' => 'ghost_ok']));
    });
