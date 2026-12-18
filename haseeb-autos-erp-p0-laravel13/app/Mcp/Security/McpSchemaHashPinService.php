<?php

declare(strict_types=1);

namespace App\Mcp\Security;

/**
 * AM-46 Canonical SHA-256 Schema Hash Pinning (Anti-Rug-Pull & Anti-Schema-Poisoning).
 * Computes deterministic digest across full tool metadata (name + title + description +
 * inputSchema + outputSchema + annotations). A 1-byte tamper triggers Fail-Closed Quarantine.
 */
final class McpSchemaHashPinService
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
