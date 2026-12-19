<?php

declare(strict_types=1);

namespace App\Mcp\Security;

use App\Core\Security\CanonicalSchemaHasher;

/**
 * Thin MCP adapter delegating to App\Core\Security\CanonicalSchemaHasher (preserves backwards compatibility).
 */
final class McpSchemaHashPinService
{
    public function __construct(
        private readonly CanonicalSchemaHasher $hasher = new CanonicalSchemaHasher(),
    ) {}

    /**
     * @param  array<string, mixed>  $toolDefinition
     */
    public function computeCanonicalHash(array $toolDefinition): string
    {
        return $this->hasher->computeCanonicalHash($toolDefinition);
    }

    /**
     * @param  array<string, mixed>  $toolDefinition
     */
    public function verifyPin(string $expectedSha256, array $toolDefinition): bool
    {
        return $this->hasher->verifyPin($expectedSha256, $toolDefinition);
    }
}
