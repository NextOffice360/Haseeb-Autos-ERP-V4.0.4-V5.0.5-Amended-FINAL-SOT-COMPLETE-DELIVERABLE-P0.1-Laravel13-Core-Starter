<?php

declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Haseeb Autos ERP — API Routes Entry Point (AM-20)
|--------------------------------------------------------------------------
| All module API endpoints (`/api/v1/*`) are intentionally split per module
| and auto-mounted by `App\Providers\ModulesServiceProvider`:
|
|   app/Modules/Identity/routes.php      -> /api/v1/auth/*, /api/v1/me, /api/v1/devices/*, /api/v1/api-clients/*
|   app/Modules/Platform/routes.php      -> /api/v1/health, /api/v1/locales/*, /api/v1/settings, /api/v1/config-trace, /api/v1/sync/*
|   app/Modules/{Module}/routes.php      -> /api/v1/{module}/* (all 15 canonical AM-04 modules)
|
| Remote/Local MCP routes live in `routes/ai.php` (`/mcp/erp`, `/mcp/client/{clientUlid}`, `erp-local` stdio).
| Super Ghost routes live in `routes/ghost.php` (OFF by default; isolated mTLS + 404 masking).
*/
