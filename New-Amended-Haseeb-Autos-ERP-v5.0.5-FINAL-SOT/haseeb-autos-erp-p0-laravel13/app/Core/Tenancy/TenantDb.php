<?php

declare(strict_types=1);

namespace App\Core\Tenancy;

use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use RuntimeException;

/**
 * R-3 / M-5 Fix: Mandatory Tenant-Scoped Query Builder & A-5 Dedicated-DB Connection Router.
 * Automatically binds the tenant's db_connection_name (shared_primary vs dedicated Enterprise DB)
 * AND unconditionally appends WHERE business_id = <context_business_id> on every query.
 */
final class TenantDb
{
    public static function connectionName(): ?string
    {
        $conn = Context::get('db_connection_name');
        if (! is_string($conn) || $conn === '' || $conn === 'shared_primary') {
            return null; // Uses default configured DB connection
        }

        return array_key_exists($conn, (array) config('database.connections', [])) ? $conn : null;
    }

    public static function table(string $table, ?int $explicitBusinessId = null): Builder
    {
        $businessId = $explicitBusinessId ?? Context::get('business_id');
        if ($businessId === null) {
            throw new RuntimeException("TenantDb::table('{$table}') called without an active business_id in Context.");
        }

        return DB::connection(self::connectionName())
            ->table($table)
            ->where("{$table}.business_id", (int) $businessId);
    }
}
