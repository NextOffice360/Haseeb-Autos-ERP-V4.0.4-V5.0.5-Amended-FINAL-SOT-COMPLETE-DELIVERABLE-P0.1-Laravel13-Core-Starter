<?php

declare(strict_types=1);

/**
 * R-11 / M-6 Fix: Pinned CORS origins per environment (NO wildcard * in production).
 */
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'mcp/*'],
    'allowed_methods' => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    'allowed_origins' => array_values(array_filter(array_map(
        'trim',
        explode(',', (string) env('CORS_ALLOWED_ORIGINS', 'https://app.haseebautos.com,https://haseebautos.com')),
    ))),
    'allowed_origins_patterns' => [],
    'allowed_headers' => [
        'Accept',
        'Accept-Language',
        'Authorization',
        'Content-Type',
        'Idempotency-Key',
        'If-Match',
        'If-None-Match',
        'MCP-Protocol-Version',
        'X-Branch-Id',
        'X-Client-Schema-Version',
        'X-Contract-Version',
        'X-Display-Mode',
        'X-Request-ULID',
        'X-Requested-With',
        'X-Warehouse-Id',
    ],
    'exposed_headers' => ['ETag', 'Retry-After', 'X-Idempotency-Replayed', 'X-Request-ULID'],
    'max_age' => 600,
    'supports_credentials' => true,
];
