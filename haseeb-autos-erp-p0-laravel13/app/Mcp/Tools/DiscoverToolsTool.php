<?php

declare(strict_types=1);

namespace App\Mcp\Tools;

use Illuminate\Support\Facades\Context;
use Laravel\Mcp\Request as McpRequest;
use Laravel\Mcp\Response as McpResponse;
use Laravel\Mcp\Server\Tool;
use Modules\AI\Services\McpToolCatalogService;

/**
 * R-8 / R-16 Fix: Thin adapter using laravel/mcp v1.x Request/Response + DB-backed McpToolCatalogService.
 * Zero hardcoded tool arrays; zero direct DB imports in App\Mcp.
 */
final class DiscoverToolsTool extends Tool
{
    public string $name = 'erp.discover_tools';

    public string $description = 'Discover RBAC-authorized Haseeb Autos ERP MCP tools from the owner-configured catalog.';

    public function __construct(private readonly McpToolCatalogService $catalog) {}

    public function handle(McpRequest $request): McpResponse
    {
        $businessId = (int) Context::get('business_id', 0);
        $query = (string) $request->get('query', '');
        $allowed = (array) request()->attributes->get('api_client.mcp_tools', []);

        $tools = $this->catalog->search($businessId, $query, $allowed);

        return McpResponse::text(json_encode(['tools' => $tools], JSON_THROW_ON_ERROR));
    }
}
