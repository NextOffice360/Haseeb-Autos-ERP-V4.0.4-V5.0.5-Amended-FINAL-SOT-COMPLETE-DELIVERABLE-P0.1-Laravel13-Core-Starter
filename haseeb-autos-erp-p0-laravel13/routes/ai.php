<?php

declare(strict_types=1);

use App\Http\Middleware\AuthenticateApiClientKey;
use App\Http\Middleware\EnsureMcpClientMatchesRoute;
use App\Http\Middleware\PropagateUlidTrace;
use App\Http\Middleware\ResolveTenantContext;
use App\Http\Middleware\ValidateMcpOrigin;
use App\Mcp\Servers\ErpOperationalServer;
use Laravel\Mcp\Facades\Mcp;

// R-1 & R-2 Fix: Mandatory Origin validation (403 on bad Origin) + BOTH /mcp/erp AND /mcp/client/{clientUlid}!
Mcp::web('/mcp/erp', ErpOperationalServer::class)
    ->middleware([
        PropagateUlidTrace::class,
        ValidateMcpOrigin::class,
        AuthenticateApiClientKey::class,
        ResolveTenantContext::class,
    ]);

Mcp::web('/mcp/client/{clientUlid}', ErpOperationalServer::class)
    ->middleware([
        PropagateUlidTrace::class,
        ValidateMcpOrigin::class,
        AuthenticateApiClientKey::class,
        EnsureMcpClientMatchesRoute::class,
        ResolveTenantContext::class,
    ]);

// Offline Local POS / Tauri Desktop MCP (OS stdio ONLY — zero open local HTTP ports!)
Mcp::local('erp-local', ErpOperationalServer::class);
