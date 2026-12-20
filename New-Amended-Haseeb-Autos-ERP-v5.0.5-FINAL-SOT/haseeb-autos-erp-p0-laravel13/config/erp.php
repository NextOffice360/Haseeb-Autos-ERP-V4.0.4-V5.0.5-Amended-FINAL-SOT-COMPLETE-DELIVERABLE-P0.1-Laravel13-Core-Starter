<?php

declare(strict_types=1);

return [
    'version' => '5.0.2-FINAL-SOT',
    'domain' => env('APP_URL', 'https://api.haseebautos.com'),
    'deployment_profile' => env('ERP_DEPLOYMENT_PROFILE', 'profile_1_shared'),
    'tenancy_mode' => env('ERP_TENANCY_MODE', 'hybrid_free_paid'),
    'default_currency' => env('ERP_DEFAULT_CURRENCY', 'PKR'),
    'default_locale' => env('ERP_DEFAULT_LOCALE', 'en'),
    'default_display_mode' => env('ERP_DEFAULT_DISPLAY_MODE', 'en_ur_bilingual'),
    'enabled_locales' => array_values(array_filter(explode(',', (string) env('ERP_ENABLED_LOCALES', 'en,ur,ur-Latn,pnb')))),
    'search_driver' => env('ERP_SEARCH_DRIVER', 'mariadb_fulltext'),
    'vector_driver' => env('ERP_VECTOR_DRIVER', 'mariadb_native'),
    'default_numbering_pattern' => env('ERP_DEFAULT_NUMBERING_PATTERN', '{PREFIX}-{BRANCH}-{FY}-{SEQ:5}'),
    'max_pagination_limit' => 100,

    // Canonical 15 Modules (AM-04)
    'canonical_modules' => [
        'Identity', 'Catalogue', 'Pricing', 'Inventory', 'Purchasing',
        'Sales', 'Customers', 'Field', 'Finance', 'Growth',
        'Messaging', 'AI', 'Platform', 'Integrations', 'Vendor',
    ],

    'mcp' => [
        'enabled' => (bool) env('MCP_SERVER_ENABLED', true),
        'external_access_enabled' => (bool) env('MCP_EXTERNAL_ACCESS_ENABLED', false),
        'protocol_version' => '2026-07-28',
        'allowed_origins' => array_values(array_filter(array_map('trim', explode(',', (string) env('MCP_ALLOWED_ORIGINS', ''))))),
        'max_tool_turns' => (int) env('MCP_MAX_TOOL_TURNS', 10),
    ],

    'super_ghost' => [
        'enabled' => (bool) env('SUPER_GHOST_ENABLED', false),
        'route_prefix' => (string) env('SUPER_GHOST_ROUTE_PREFIX', '__ghost_disabled__'),
        'required_edge_header' => (string) env('SUPER_GHOST_REQUIRED_HEADER', 'X-HBC-Ghost-Edge-Verified'),
    ],
];
