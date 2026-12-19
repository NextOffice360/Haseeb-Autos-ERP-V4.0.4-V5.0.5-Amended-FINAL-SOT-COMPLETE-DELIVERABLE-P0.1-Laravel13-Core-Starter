<?php

declare(strict_types=1);

namespace Modules\AI\Services;

use Illuminate\Support\Facades\DB;

/**
 * R-8 / B-2 Fix: Data-driven owner-configurable MCP Tool Catalog (reads mcp_tool_catalog table).
 * Keeps App\Mcp thin (zero DB imports in App\Mcp!).
 */
final class McpToolCatalogService
{
    /**
     * @param  list<string>  $clientWhitelist
     * @return list<array{name: string, domain: string, tier: string, description: string}>
     */
    public function search(int $businessId, string $query = '', array $clientWhitelist = []): array
    {
        $q = strtolower(trim($query));

        $rows = DB::table('mcp_tool_catalog')
            ->whereIn('business_id', [0, $businessId])
            ->where('is_enabled', true)
            ->orderBy('tool_name')
            ->get();

        $out = [];
        foreach ($rows as $row) {
            $name = (string) $row->tool_name;
            if ($clientWhitelist !== [] && ! in_array($name, $clientWhitelist, true)) {
                continue;
            }
            if ($q !== '' && ! str_contains(strtolower($name), $q) && ! str_contains(strtolower((string) $row->domain), $q)) {
                continue;
            }
            $out[$name] = [
                'name' => $name,
                'domain' => (string) $row->domain,
                'tier' => (string) $row->security_tier,
                'description' => (string) $row->description,
            ];
        }

        return array_values($out);
    }
}
