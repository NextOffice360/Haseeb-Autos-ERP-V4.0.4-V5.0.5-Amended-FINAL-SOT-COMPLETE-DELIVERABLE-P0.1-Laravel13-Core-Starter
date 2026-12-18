<?php

declare(strict_types=1);

namespace App\Core\Policy;

/**
 * Pure-JSON RBAC/ABAC Policy Evaluator (ADR-012 / AM-10).
 * Operates identically in Laravel 13, NestJS, ASP.NET Core, and React client preview.
 */
final class AccessPolicyEvaluator
{
    /**
     * @param  array<string, mixed>  $policy
     */
    public function allows(array $policy, string $permission): bool
    {
        $denied = $policy['deny'] ?? [];
        if (in_array($permission, $denied, true) || in_array('*', $denied, true)) {
            return false;
        }

        $allowed = $policy['allow'] ?? [];
        if (in_array('*', $allowed, true) || in_array($permission, $allowed, true)) {
            return true;
        }

        // Prefix wildcard check e.g. "catalogue.*"
        $parts = explode('.', $permission);
        if (count($parts) >= 2 && in_array($parts[0] . '.*', $allowed, true)) {
            return true;
        }

        return false;
    }

    /**
     * @param  array<string, mixed>  $policy
     * @return list<string>
     */
    public function hiddenFields(array $policy): array
    {
        return array_values(array_filter(
            (array) ($policy['hidden_fields'] ?? []),
            static fn (mixed $v): bool => is_string($v) && $v !== '',
        ));
    }
}
