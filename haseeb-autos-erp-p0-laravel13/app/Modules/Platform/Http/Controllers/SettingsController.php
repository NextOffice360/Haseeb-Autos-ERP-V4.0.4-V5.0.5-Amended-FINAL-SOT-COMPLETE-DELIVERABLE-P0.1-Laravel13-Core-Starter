<?php

declare(strict_types=1);

namespace Modules\Platform\Http\Controllers;

use App\Core\Audit\AuditLogger;
use App\Core\Support\ApiEnvelope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Modules\Platform\Models\SettingValue;
use Modules\Platform\Services\SettingsService;

/**
 * Owner-Configurable Settings & AM-03 Configuration Trace API (Zero Hardcoding).
 */
final class SettingsController
{
    public function upsert(Request $request, AuditLogger $audit): JsonResponse
    {
        $v = $request->validate([
            'setting_key' => ['required', 'string', 'max:140'],
            'scope_level' => ['required', 'string', 'in:tenant,branch,user,preset,jurisdiction,capability'],
            'scope_id' => ['sometimes', 'integer', 'min:0'],
            'value' => ['present'],
        ]);

        $businessId = (int) Context::get('business_id');
        $scopeId = (int) ($v['scope_id'] ?? 0);

        $existing = SettingValue::query()
            ->where('scope_level', $v['scope_level'])
            ->where('scope_id', $scopeId)
            ->where('setting_key', $v['setting_key'])
            ->first();

        $before = $existing?->value_json ?? [];
        if ($existing === null) {
            $record = SettingValue::create([
                'business_id' => $businessId,
                'scope_level' => $v['scope_level'],
                'scope_id' => $scopeId,
                'setting_key' => $v['setting_key'],
                'value_json' => ['value' => $v['value']],
                'version' => 1,
            ]);
        } else {
            $existing->value_json = ['value' => $v['value']];
            $existing->version = ((int) $existing->version) + 1;
            $existing->save();
            $record = $existing;
        }

        $audit->record($businessId, 'settings.updated', 'setting', str_pad((string) $record->setting_value_id, 26, '0', STR_PAD_LEFT), $before, ['value' => $v['value']]);

        return ApiEnvelope::ok([
            'setting_key' => $record->setting_key,
            'scope_level' => $record->scope_level,
            'scope_id' => $record->scope_id,
            'value' => $v['value'],
            'version' => (int) $record->version,
        ]);
    }

    public function trace(Request $request, SettingsService $settings): JsonResponse
    {
        $v = $request->validate([
            'key' => ['required', 'string', 'max:140'],
            'branch_id' => ['sometimes', 'integer'],
            'user_id' => ['sometimes', 'integer'],
        ]);

        $result = $settings->resolveWithTrace($v['key'], [
            'branch' => (int) ($v['branch_id'] ?? Context::get('branch_id', 0)),
            'user' => (int) ($v['user_id'] ?? Context::get('actor_user_id', 0)),
        ]);

        return ApiEnvelope::ok($result);
    }
}
