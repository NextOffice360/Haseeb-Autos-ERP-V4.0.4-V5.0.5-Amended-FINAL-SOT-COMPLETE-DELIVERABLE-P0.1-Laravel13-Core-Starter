<?php

declare(strict_types=1);

namespace App\Core\Policy;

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
