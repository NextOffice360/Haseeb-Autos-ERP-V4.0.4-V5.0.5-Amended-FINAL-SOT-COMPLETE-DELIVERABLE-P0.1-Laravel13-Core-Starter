<?php

declare(strict_types=1);

namespace App\Core\Security;

/**
 * Pure stateless canonical JSON SHA-256 hasher (AM-46).
 * Lives in App\Core so BOTH ModuleIntegrations AND App\Mcp depend strictly on Core (zero Deptrac violations).
 */
final class CanonicalSchemaHasher
{
    /**
     * @param  array<string, mixed>  $toolDefinition
     */
    public function computeCanonicalHash(array $toolDefinition): string
    {
        $canonical = $this->sortKeysRecursive([
            'name' => $toolDefinition['name'] ?? '',
            'title' => $toolDefinition['title'] ?? '',
            'description' => $toolDefinition['description'] ?? '',
            'inputSchema' => $toolDefinition['inputSchema'] ?? [],
            'outputSchema' => $toolDefinition['outputSchema'] ?? [],
            'annotations' => $toolDefinition['annotations'] ?? [],
        ]);

        return hash('sha256', json_encode($canonical, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
    }

    /**
     * @param  array<string, mixed>  $toolDefinition
     */
    public function verifyPin(string $expectedSha256, array $toolDefinition): bool
    {
        return hash_equals($expectedSha256, $this->computeCanonicalHash($toolDefinition));
    }

    private function sortKeysRecursive(mixed $value): mixed
    {
        if (! is_array($value)) {
            return $value;
        }
        if (! array_is_list($value)) {
            ksort($value);
        }
        foreach ($value as $k => $v) {
            $value[$k] = $this->sortKeysRecursive($v);
        }

        return $value;
    }
}
