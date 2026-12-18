<?php

declare(strict_types=1);

namespace App\Core\Policy;

/**
 * D-93 Mandatory Server-Side RBAC/ABAC Sensitive Field Masking.
 * Never trusts frontend hiding; strips cost_amount, profit_margin, bank_iban, etc. on the server.
 */
final class FieldMasker
{
    /**
     * @param  array<string, mixed>  $payload
     * @param  list<string>  $hiddenFields
     * @return array{data: array<string, mixed>, masked_fields: list<string>}
     */
    public function mask(array $payload, array $hiddenFields): array
    {
        if ($hiddenFields === []) {
            return ['data' => $payload, 'masked_fields' => []];
        }

        $masked = [];
        $cleaned = $this->stripRecursive($payload, array_flip($hiddenFields), $masked);

        return [
            'data' => $cleaned,
            'masked_fields' => array_values(array_unique($masked)),
        ];
    }

    /**
     * @param  array<mixed>  $data
     * @param  array<string, int>  $hiddenMap
     * @param  list<string>  $masked
     * @return array<mixed>
     */
    private function stripRecursive(array $data, array $hiddenMap, array &$masked): array
    {
        foreach ($data as $key => $value) {
            if (is_string($key) && isset($hiddenMap[$key])) {
                unset($data[$key]);
                $masked[] = $key;
                continue;
            }
            if (is_array($value)) {
                $data[$key] = $this->stripRecursive($value, $hiddenMap, $masked);
            }
        }

        return $data;
    }
}
