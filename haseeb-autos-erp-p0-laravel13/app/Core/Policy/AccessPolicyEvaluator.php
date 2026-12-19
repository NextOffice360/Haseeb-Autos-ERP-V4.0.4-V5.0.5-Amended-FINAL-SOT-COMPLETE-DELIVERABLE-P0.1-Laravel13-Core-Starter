<?php

declare(strict_types=1);

namespace App\Core\Policy;

final class AccessPolicyEvaluator
{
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

        $parts = explode('.', $permission);
        if (count($parts) >= 2 && in_array($parts[0] . '.*', $allowed, true)) {
            return true;
        }

        return false;
    }

    /**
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
