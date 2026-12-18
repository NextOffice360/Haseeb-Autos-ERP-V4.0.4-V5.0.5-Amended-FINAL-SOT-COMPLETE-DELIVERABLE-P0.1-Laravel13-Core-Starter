<?php

declare(strict_types=1);

namespace Modules\Platform\Http\Controllers;

use App\Core\Support\ApiEnvelope;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

final class HealthAndCapabilitiesController
{
    public function health(): JsonResponse
    {
        $dbOk = true;
        $driver = DB::connection()->getDriverName();
        try {
            DB::select('SELECT 1');
        } catch (\Throwable) {
            $dbOk = false;
        }

        return ApiEnvelope::ok([
            'status' => $dbOk ? 'ok' : 'degraded',
            'version' => config('erp.version'),
            'profile' => config('erp.deployment_profile'),
            'database' => [
                'driver' => $driver,
                'connected' => $dbOk,
            ],
            'modules' => config('erp.canonical_modules'),
            'mcp_protocol' => config('erp.mcp.protocol_version'),
        ], $dbOk ? 200 : 503);
    }
}
