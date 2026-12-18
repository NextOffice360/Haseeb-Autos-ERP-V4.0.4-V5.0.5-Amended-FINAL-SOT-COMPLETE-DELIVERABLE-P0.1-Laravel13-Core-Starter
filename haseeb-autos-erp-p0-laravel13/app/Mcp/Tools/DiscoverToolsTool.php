<?php

declare(strict_types=1);

namespace App\Mcp\Tools;

use Laravel\Mcp\Server\Tool;

/**
 * Progressive Disclosure Searchable Tool Catalog (AM-46 / AM-59).
 * Prevents 150k-token context bloat safely WITHOUT arbitrary LLM Python execution (D-39).
 */
final class DiscoverToolsTool extends Tool
{
    public string $name = 'erp.discover_tools';

    public string $description = 'Discover RBAC-authorized Haseeb Autos ERP MCP tools by keyword or module domain.';

    /**
     * @param  array<string, mixed>  $arguments
     * @return array<string, mixed>
     */
    public function handle(array $arguments): array
    {
        $query = strtolower((string) ($arguments['query'] ?? ''));
        $allowed = (array) request()->attributes->get('api_client.mcp_tools', []);

        $catalog = [
            ['name' => 'inventory.search_parts', 'tier' => 'TIER_1_READ', 'domain' => 'inventory'],
            ['name' => 'inventory.check_fitment', 'tier' => 'TIER_1_READ', 'domain' => 'catalogue'],
            ['name' => 'sales.get_customer_360', 'tier' => 'TIER_1_READ', 'domain' => 'customers'],
            ['name' => 'commerce.recommend_and_prepare_order', 'tier' => 'TIER_2_DRAFT_CONFIRM', 'domain' => 'growth'],
            ['name' => 'ocr.stage_extracted_document', 'tier' => 'TIER_2_DRAFT_CONFIRM', 'domain' => 'ai'],
        ];

        $filtered = array_values(array_filter($catalog, static function (array $item) use ($query, $allowed): bool {
            if ($allowed !== [] && ! in_array($item['name'], $allowed, true)) {
                return false;
            }

            return $query === '' || str_contains($item['name'], $query) || str_contains($item['domain'], $query);
        }));

        return ['tools' => $filtered];
    }
}
