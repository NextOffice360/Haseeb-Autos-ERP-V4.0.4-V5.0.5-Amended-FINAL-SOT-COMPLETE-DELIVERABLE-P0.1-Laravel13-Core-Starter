<?php

declare(strict_types=1);

/**
 * R-3 / M-5 CI Gate: Scans app/Modules/ to ensure NO raw DB::table() read/write omits business_id scoping.
 * Prefer BelongsToTenant Eloquent models or TenantDb::table().
 */
$baseDir = dirname(__DIR__, 2) . '/app/Modules';
$globalTables = ['businesses', 'saas_plans', 'locales', 'translation_keys'];
$errors = [];

$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($baseDir));
foreach ($it as $file) {
    if (! $file->isFile() || $file->getExtension() !== 'php') {
        continue;
    }
    $path = $file->getPathname();
    $code = (string) file_get_contents($path);
    if (preg_match_all('/DB::table\s*\(\s*['"]([a-z0-9_]+)['"]\s*\)(.*?);/s', $code, $matches, PREG_SET_ORDER)) {
        foreach ($matches as $m) {
            $tbl = $m[1];
            $chain = $m[2];
            if (in_array($tbl, $globalTables, true)) {
                continue;
            }
            if (! str_contains($chain, 'business_id')) {
                $rel = str_replace(dirname(__DIR__, 2) . '/', '', $path);
                $errors[] = "{$rel}: Raw DB::table('{$tbl}') without explicit business_id scope! Use BelongsToTenant model or TenantDb::table().";
            }
        }
    }
}

if ($errors !== []) {
    fwrite(STDERR, "TENANT QUERY LINT FAILED:\n - " . implode("\n - ", $errors) . "\n");
    exit(1);
}

echo "PASS: Zero unscoped raw DB::table() queries found in app/Modules/.\n";
