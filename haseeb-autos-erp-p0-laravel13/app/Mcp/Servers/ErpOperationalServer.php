<?php

declare(strict_types=1);

namespace App\Mcp\Servers;

use App\Mcp\Tools\DiscoverToolsTool;
use Laravel\Mcp\Server;

/**
 * Primary Stateless Streamable HTTP MCP Server (MCP 2026-07-28, AM-46).
 * Strictly delegates to app/Modules/* Actions/Contracts — ZERO raw SQL or Models!
 */
final class ErpOperationalServer extends Server
{
    public string $name = 'Haseeb Autos ERP Operational MCP Server';

    public string $version = '5.0.0';

    public array $tools = [
        DiscoverToolsTool::class,
    ];
}
