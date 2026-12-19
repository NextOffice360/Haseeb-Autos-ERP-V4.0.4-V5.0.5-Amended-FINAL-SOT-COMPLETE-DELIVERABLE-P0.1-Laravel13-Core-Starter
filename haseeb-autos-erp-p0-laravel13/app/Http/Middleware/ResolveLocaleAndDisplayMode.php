<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Symfony\Component\HttpFoundation\Response;

final class ResolveLocaleAndDisplayMode
{
    public function handle(Request $request, Closure $next): Response
    {
        $allowedLocales = (array) config('erp.enabled_locales', ['en', 'ur', 'ur-Latn', 'pnb']);
        $defaultLocale = (string) config('erp.default_locale', 'en');
        $requested = (string) $request->header('Accept-Language', $defaultLocale);
        $primary = trim(explode(',', $requested)[0]);
        $locale = in_array($primary, $allowedLocales, true) ? $primary : $defaultLocale;

        $allowedModes = ['en_only', 'ur_rtl_only', 'en_ur_bilingual', 'en_roman_ur'];
        $defaultMode = (string) config('erp.default_display_mode', 'en_ur_bilingual');
        $requestedMode = (string) $request->header('X-Display-Mode', $defaultMode);
        $displayMode = in_array($requestedMode, $allowedModes, true) ? $requestedMode : $defaultMode;

        app()->setLocale($locale);
        Context::add('locale', $locale);
        Context::add('display_mode', $displayMode);

        return $next($request);
    }
}
