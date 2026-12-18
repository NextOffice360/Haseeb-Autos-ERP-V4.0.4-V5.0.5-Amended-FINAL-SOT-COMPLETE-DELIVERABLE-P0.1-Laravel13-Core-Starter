<?php
declare(strict_types=1);
namespace App\Mcp\Servers;

use App\Mcp\Tools\SearchPartsTool;
use Laravel\Mcp\Server;

/**
 * Stateless Streamable HTTP MCP Server (MCP 2026-07-28) via official laravel/mcp.
 * Exposes ONLY RBAC-filtered Tier-1 Read & Tier-2 Draft tools (zero raw SQL, zero destructive writes).
 */
final class ErpOperationalServer extends Server
{
    public string $name = 'Haseeb Autos ERP Operational MCP Server';
    public string $version = '5.0.0';
    public array $tools = [SearchPartsTool::class];
}
