<?php

declare(strict_types=1);

namespace App\Mcp\Servers;

use App\Mcp\Tools\DiscoverToolsTool;
use Laravel\Mcp\Server;

final class ErpOperationalServer extends Server
{
    public string $name = 'Haseeb Autos ERP Operational MCP Server';

    public string $version = '5.0.2';

    public array $tools = [
        DiscoverToolsTool::class,
    ];
}
