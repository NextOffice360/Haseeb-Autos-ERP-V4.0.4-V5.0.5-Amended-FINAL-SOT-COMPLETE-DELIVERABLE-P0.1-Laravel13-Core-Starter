<?php

declare(strict_types=1);

namespace Modules\Platform\Services;

use Illuminate\Support\Facades\DB;

/**
 * Module #1: SaaS-Control — Conditional Free Self-Hosted vs Commercial Paid SaaS Gate.
 * Free self-hosted runs cleanly as business_id = 1 with zero license barriers.
 */
final class SaasEntitlementService
{
    public function hasCapability(int $businessId, string $capability): bool
    {
        $row = DB::table('businesses as b')
            ->leftJoin('saas_plans as p', 'p.plan_id', '=', 'b.plan_id')
            ->where('b.business_id', $businessId)
            ->select(['p.entitlements_json'])
            ->first();

        if ($row === null || $row->entitlements_json === null) {
            return true;
        }

        $entitlements = json_decode((string) $row->entitlements_json, true) ?: [];

        return in_array('*', $entitlements, true) || in_array($capability, $entitlements, true);
    }
}
