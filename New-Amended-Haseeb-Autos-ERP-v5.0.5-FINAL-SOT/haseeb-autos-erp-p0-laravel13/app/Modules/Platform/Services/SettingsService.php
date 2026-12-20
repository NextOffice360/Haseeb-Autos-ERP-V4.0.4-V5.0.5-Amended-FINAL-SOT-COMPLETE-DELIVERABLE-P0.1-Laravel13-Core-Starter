<?php

declare(strict_types=1);

namespace Modules\Platform\Services;

use Illuminate\Support\Facades\Log;
use Modules\Platform\Models\SettingValue;

/**
 * 7-Level Settings Precedence Resolver & AM-03 Configuration Trace Service.
 * R-20 Fix: Never silently swallows malformed values — logs explicit warning.
 */
final class SettingsService
{
    private const array LEVELS = ['platform', 'capability', 'preset', 'jurisdiction', 'tenant', 'branch', 'user'];

    /**
     * @param  array<string, int>  $scopeIds
     * @return array{key: string, effective_value: mixed, winning_level: string, trace: list<array<string, mixed>>}
     */
    public function resolveWithTrace(string $key, array $scopeIds = [], mixed $platformDefault = null): array
    {
        $rows = SettingValue::query()
            ->where('setting_key', $key)
            ->get()
            ->groupBy('scope_level');

        $trace = [[
            'level' => 'platform',
            'scope_id' => 0,
            'matched' => true,
            'value' => $platformDefault,
        ]];
        $effective = $platformDefault;
        $winning = 'platform';

        foreach (self::LEVELS as $level) {
            if ($level === 'platform') {
                continue;
            }
            $targetScopeId = (int) ($scopeIds[$level] ?? 0);
            $match = ($rows->get($level) ?? collect())->first(
                static fn (SettingValue $r): bool => (int) $r->scope_id === $targetScopeId,
            );

            if ($match !== null) {
                $val = $match->value_json;
                if (! is_array($val) || ! array_key_exists('value', $val)) {
                    Log::warning('Malformed settings_values payload encountered during resolution.', [
                        'setting_key' => $key,
                        'scope_level' => $level,
                        'setting_value_id' => $match->setting_value_id,
                    ]);
                    continue;
                }
                $effective = $val['value'];
                $winning = $level;
                $trace[] = [
                    'level' => $level,
                    'scope_id' => $targetScopeId,
                    'matched' => true,
                    'value' => $effective,
                    'version' => (int) $match->version,
                ];
            } else {
                $trace[] = ['level' => $level, 'scope_id' => $targetScopeId, 'matched' => false, 'value' => null];
            }
        }

        return [
            'key' => $key,
            'effective_value' => $effective,
            'winning_level' => $winning,
            'trace' => $trace,
        ];
    }
}
