<?php

declare(strict_types=1);

$dir = dirname(__DIR__, 2) . '/database/migrations';
$globalTables = [
    'saas_plans', 'businesses', 'locales', 'translation_keys',
    'ghost_principals', 'ghost_kill_switches', 'ghost_audit_worm',
    'password_reset_tokens', 'sessions', 'personal_access_tokens',
    'cache', 'cache_locks', 'jobs', 'job_batches', 'failed_jobs',
];
$errors = [];

foreach (glob($dir . '/*.php') ?: [] as $file) {
    $code = (string) file_get_contents($file);
    $base = basename($file);

    if (preg_match('/->enum\s*\(/i', $code)) {
        $errors[] = "{$base}: BANNED ->enum() found. Use ->string(..., 40) + PHP Enum.";
    }
    if (! str_contains($code, 'utf8mb4_unicode_ci')) {
        $errors[] = "{$base}: Missing AM-23 explicit utf8mb4_unicode_ci collation pin.";
    }
    if (preg_match_all('/Schema::create\s*\(\s*['"]([^'"]+)['"]\s*,.*?\}\s*\);/s', $code, $matches, PREG_SET_ORDER)) {
        foreach ($matches as $m) {
            $table = $m[1];
            $body = $m[0];
            if (in_array($table, $globalTables, true)) {
                continue;
            }
            if (! str_contains($body, 'business_id')) {
                $errors[] = "{$base} ({$table}): Missing business_id column (AM-28 / AM-38).";
            }
            if (preg_match('/->unique\s*\(\s*\)/', $body)) {
                $errors[] = "{$base} ({$table}): Standalone ->unique() forbidden on tenant table! Use composite unique(['business_id', ...]).";
            }
        }
    }
}

if ($errors !== []) {
    fwrite(STDERR, "MIGRATION LINT FAILED:\n - " . implode("\n - ", $errors) . "\n");
    exit(1);
}

echo "PASS: All migrations obey AM-23, AM-38 & Portable SQL.\n";
