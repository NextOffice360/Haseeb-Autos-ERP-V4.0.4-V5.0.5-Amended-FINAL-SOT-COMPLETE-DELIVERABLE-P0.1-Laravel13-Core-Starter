<?php

declare(strict_types=1);

/**
 * AM-61 / DOC-GOV-019 CI Gate: Dependency Grace-Band Linter
 *
 * Enforces semantic Grace Bands across composer.json (and any package.json in the repo):
 *  - ALLOWS caret Grace Bands (^X.Y, ^X.Y.Z, ^0.Y) and bounded ranges (>=X.Y.Z <NextMajor)
 *  - BLOCKS rigid exact pins ("9.3.1", "4.3.5") that break productivity on security patches
 *  - BLOCKS tilde pins on stable >=1.0 packages ("~4.3.5") that needlessly freeze minor updates
 *  - BLOCKS dangerous unbounded wildcards ("*", "latest", ">=4.0.0" without upper major bound)
 */
$root = dirname(__DIR__, 2);
$errors = [];
$checkedFiles = 0;
$checkedDeps = 0;

$validateConstraint = static function (string $file, string $pkg, string $constraint) use (&$errors, &$checkedDeps): void {
    $checkedDeps++;
    $c = trim($constraint);

    if (str_starts_with($pkg, 'ext-') || str_starts_with($pkg, 'lib-') || str_starts_with($c, 'workspace:')) {
        return;
    }

    if ($c === '*' || strtolower($c) === 'latest' || preg_match('/^\d+\.\*$/', $c)) {
        $errors[] = "{$file} [{$pkg}: {$c}]: Unbounded wildcard/latest is forbidden. Use a caret Grace Band (^X.Y.Z).";

        return;
    }

    if (preg_match('/^=?v?\d+\.\d+(\.\d+)?(-[A-Za-z0-9.]+)?$/', $c)) {
        $errors[] = "{$file} [{$pkg}: {$c}]: Rigid exact version pin forbidden (AM-61). Use caret Grace Band (^{$c}) so non-breaking patches/minors pass CI.";

        return;
    }

    if (preg_match('/^~([1-9]\d*)\./', $c)) {
        $errors[] = "{$file} [{$pkg}: {$c}]: Tilde (~) pin on stable >=1.0 package blocks non-breaking minor updates (AM-61). Use caret (^) Grace Band.";

        return;
    }

    $isCaret = (bool) preg_match('/^\^\d+(\.\d+){1,2}(-[A-Za-z0-9.]+)?$/', $c);
    $isBoundedRange = str_contains($c, '>=') && str_contains($c, '<');
    $isUnionCaret = str_contains($c, '||') && str_contains($c, '^');

    if (! $isCaret && ! $isBoundedRange && ! $isUnionCaret) {
        $errors[] = "{$file} [{$pkg}: {$c}]: Non-standard or unbounded constraint. Use caret Grace Band (^X.Y.Z) or bounded range (>=X.Y.Z <NextMajor).";
    }
};

$composerFile = $root . '/composer.json';
if (is_file($composerFile)) {
    $checkedFiles++;
    $data = json_decode((string) file_get_contents($composerFile), true, 512, JSON_THROW_ON_ERROR);
    foreach (['require', 'require-dev'] as $section) {
        foreach ((array) ($data[$section] ?? []) as $pkg => $constraint) {
            $validateConstraint('composer.json', (string) $pkg, (string) $constraint);
        }
    }
}

$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root));
foreach ($it as $fileInfo) {
    if (! $fileInfo->isFile() || $fileInfo->getFilename() !== 'package.json') {
        continue;
    }
    $path = $fileInfo->getPathname();
    if (str_contains($path, '/node_modules/') || str_contains($path, '/vendor/')) {
        continue;
    }
    $checkedFiles++;
    $rel = str_replace($root . '/', '', $path);
    $data = json_decode((string) file_get_contents($path), true, 512, JSON_THROW_ON_ERROR);
    foreach (['dependencies', 'devDependencies'] as $section) {
        foreach ((array) ($data[$section] ?? []) as $pkg => $constraint) {
            $validateConstraint($rel, (string) $pkg, (string) $constraint);
        }
    }
}

if ($errors !== []) {
    fwrite(STDERR, "AM-61 DEPENDENCY GRACE-BAND LINT FAILED:\n - " . implode("\n - ", $errors) . "\n");
    exit(1);
}

echo "PASS: All {$checkedDeps} dependencies across {$checkedFiles} manifest(s) obey AM-61 SemVer Grace Bands.\n";
