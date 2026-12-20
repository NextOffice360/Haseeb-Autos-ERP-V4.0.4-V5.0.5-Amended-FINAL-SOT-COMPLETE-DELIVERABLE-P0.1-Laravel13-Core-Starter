<?php

declare(strict_types=1);

/**
 * AM-23 Mandatory Database Connection Collation Pin + R-10 Production Postgres TLS (sslmode=require).
 * Merge into your fresh Laravel 13 config/database.php connections array.
 */
return [
    'mariadb' => [
        'driver' => 'mariadb',
        'host' => env('DB_HOST', '127.0.0.1'),
        'port' => env('DB_PORT', '3306'),
        'database' => env('DB_DATABASE', 'haseeb_erp'),
        'username' => env('DB_USERNAME', 'haseeb_app'),
        'password' => env('DB_PASSWORD', ''),
        'charset' => env('DB_CHARSET', 'utf8mb4'),
        'collation' => env('DB_COLLATION', 'utf8mb4_unicode_ci'),
        'prefix' => '',
        'strict' => true,
        'engine' => 'InnoDB',
    ],
    'mysql' => [
        'driver' => 'mysql',
        'host' => env('DB_MYSQL84_HOST', '127.0.0.1'),
        'port' => env('DB_MYSQL84_PORT', '3307'),
        'database' => env('DB_DATABASE', 'haseeb_erp'),
        'username' => env('DB_USERNAME', 'haseeb_app'),
        'password' => env('DB_PASSWORD', ''),
        'charset' => env('DB_CHARSET', 'utf8mb4'),
        'collation' => env('DB_COLLATION', 'utf8mb4_unicode_ci'),
        'prefix' => '',
        'strict' => true,
        'engine' => 'InnoDB',
    ],
    'pgsql' => [
        'driver' => 'pgsql',
        'host' => env('DB_PGSQL16_HOST', '127.0.0.1'),
        'port' => env('DB_PGSQL16_PORT', '5432'),
        'database' => env('DB_DATABASE', 'haseeb_erp'),
        'username' => env('DB_USERNAME', 'haseeb_app'),
        'password' => env('DB_PASSWORD', ''),
        'charset' => 'utf8',
        'prefix' => '',
        'search_path' => 'public',
        // R-10 Fix: require TLS by default; override DB_PGSQL_SSLMODE=prefer only in local dev
        'sslmode' => env('DB_PGSQL_SSLMODE', 'require'),
    ],
];
