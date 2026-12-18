<?php

declare(strict_types=1);

use App\Http\Middleware\AuthenticateApiClientKey;
use App\Http\Middleware\ResolveTenantContext;
use App\Mcp\Servers\ErpOperationalServer;
use Laravel\Mcp\Facades\Mcp;

// Remote Stateless Streamable HTTP MCP Endpoint (MCP 2026-07-28, AM-46)
Mcp::web('/mcp/erp', ErpOperationalServer::class)
    ->middleware([AuthenticateApiClientKey::class, ResolveTenantContext::class]);

// Offline Local POS / Tauri Desktop MCP (OS stdio ONLY — Zero local HTTP ports!)
Mcp::local('erp-local', ErpOperationalServer::class);
