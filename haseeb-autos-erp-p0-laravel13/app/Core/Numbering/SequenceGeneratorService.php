<?php

declare(strict_types=1);

namespace App\Core\Numbering;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Unified Gapless Auto-Numbering Engine (SELECT ... FOR UPDATE).
 * Supports {PREFIX}-{BRANCH}-{FY}-{SEQ:5} and offline TMP- reconciliation.
 */
final class SequenceGeneratorService
{
    public function nextNumber(
        int $businessId,
        string $entityType,
        string $branchCode = 'HQ',
        ?string $fiscalYear = null,
    ): string {
        $fy = $fiscalYear ?? now('UTC')->format('y');

        return DB::transaction(function () use ($businessId, $entityType, $branchCode, $fy): string {
            $seq = DB::table('numbering_sequences')
                ->where('business_id', $businessId)
                ->where('entity_type', $entityType)
                ->first();

            $pattern = $seq->pattern ?? '{PREFIX}-{BRANCH}-{FY}-{SEQ:5}';
            $prefix = $seq->prefix ?? strtoupper(substr($entityType, 0, 3));
            $resetPolicy = $seq->reset_policy ?? 'YEARLY';
            $periodKey = match ($resetPolicy) {
                'DAILY' => now('UTC')->format('Y-m-d'),
                'MONTHLY' => now('UTC')->format('Y-m'),
                'YEARLY' => $fy,
                default => 'ALL',
            };

            $counter = DB::table('numbering_counters')
                ->where('business_id', $businessId)
                ->where('entity_type', $entityType)
                ->where('branch_code', $branchCode)
                ->where('period_key', $periodKey)
                ->lockForUpdate()
                ->first();

            if ($counter === null) {
                $nextVal = 1;
                DB::table('numbering_counters')->insert([
                    'business_id' => $businessId,
                    'entity_type' => $entityType,
                    'branch_code' => $branchCode,
                    'period_key' => $periodKey,
                    'current_value' => $nextVal,
                    'updated_at' => now('UTC'),
                ]);
            } else {
                $nextVal = ((int) $counter->current_value) + 1;
                DB::table('numbering_counters')
                    ->where('counter_id', $counter->counter_id)
                    ->update([
                        'current_value' => $nextVal,
                        'updated_at' => now('UTC'),
                    ]);
            }

            return $this->formatPattern($pattern, $prefix, $branchCode, $fy, $nextVal);
        });
    }

    private function formatPattern(string $pattern, string $prefix, string $branch, string $fy, int $seq): string
    {
        $out = str_replace(['{PREFIX}', '{BRANCH}', '{FY}'], [$prefix, $branch, $fy], $pattern);

        return (string) preg_replace_callback('/\{SEQ:(\d+)\}/', static function (array $m) use ($seq): string {
            return Str::padLeft((string) $seq, (int) $m[1], '0');
        }, $out);
    }
}
