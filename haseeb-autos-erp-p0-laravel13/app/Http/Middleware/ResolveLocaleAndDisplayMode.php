<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Symfony\Component\HttpFoundation\Response;

/**
 * Resolves 4-Mode Trilingual RTL Locale (en | ur | ur-Latn | pnb).
 */
final class ResolveLocaleAndDisplayMode
{
    public function handle(Request $request, Closure $next): Response
    {
        $allowed = config('erp.enabled_locales', ['en', 'ur', 'ur-Latn']);
        $requested = (string) $request->header('Accept-Language', config('erp.default_locale', 'en'));
        $primary = explode(',', $requested)[0];
        $locale = in_array($primary, $allowed, true) ? $primary : 'en';

        app()->setLocale($locale);
        Context::add('locale', $locale);

        return $next($request);
    }
}
