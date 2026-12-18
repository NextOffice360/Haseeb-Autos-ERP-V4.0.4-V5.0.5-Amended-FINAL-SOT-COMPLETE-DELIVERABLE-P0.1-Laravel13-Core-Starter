<?php

declare(strict_types=1);

namespace Modules\Platform\Http\Controllers;

use App\Core\Support\ApiEnvelope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;

/**
 * Part 16 Database-Driven Localization Bundle Endpoint (with ETag & 304 caching).
 */
final class LocaleBundleController
{
    public function show(Request $request, string $locale): JsonResponse
    {
        $businessId = (int) Context::get('business_id', 0);

        $rows = DB::table('translation_keys as k')
            ->leftJoin('translation_values as v_sys', static function ($join) use ($locale): void {
                $join->on('v_sys.key_id', '=', 'k.key_id')
                    ->where('v_sys.business_id', '=', 0)
                    ->where('v_sys.locale_code', '=', $locale);
            })
            ->leftJoin('translation_values as v_biz', static function ($join) use ($locale, $businessId): void {
                $join->on('v_biz.key_id', '=', 'k.key_id')
                    ->where('v_biz.business_id', '=', $businessId)
                    ->where('v_biz.locale_code', '=', $locale);
            })
            ->select([
                'k.key_name',
                'k.default_en',
                'v_sys.translated_text as sys_text',
                'v_biz.translated_text as biz_text',
            ])
            ->orderBy('k.key_name')
            ->get();

        $messages = [];
        foreach ($rows as $row) {
            $messages[$row->key_name] = $row->biz_text ?? $row->sys_text ?? $row->default_en;
        }

        $etag = '"' . sha1($locale . '|' . $businessId . '|' . json_encode($messages)) . '"';
        if ($request->header('If-None-Match') === $etag) {
            return response()->json(null, 304, ['ETag' => $etag, 'Cache-Control' => 'public, max-age=300']);
        }

        $response = ApiEnvelope::ok([
            'locale' => $locale,
            'direction' => in_array($locale, ['ur', 'pnb', 'ar'], true) ? 'rtl' : 'ltr',
            'messages' => $messages,
        ]);

        $response->headers->set('ETag', $etag);
        $response->headers->set('Cache-Control', 'public, max-age=300');

        return $response;
    }
}
