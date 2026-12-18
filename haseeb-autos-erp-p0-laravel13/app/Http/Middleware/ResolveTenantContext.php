<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\Response;

/**
 * Octane-Safe Request-Scoped Tenant Resolver (AM-16, AM-28, AM-38, FIX-1).
 * Resolves business_id STRICTLY from authenticated principal (Sanctum session,
 * Offline Device PAT, OAuth 2.1 token, or SCR-API-MCP-KEYS client) — NEVER from client body.
 */
final class ResolveTenantContext
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        $apiClientBusinessId = $request->attributes->get('api_client.business_id');

        $businessId = $user?->business_id ?? $apiClientBusinessId;
        if ($businessId === null) {
            return ApiEnvelope::error(
                code: 'auth.tenant_context_missing',
                messageKey: 'auth.errors.tenant_missing',
                message: 'Authenticated business context is required.',
                status: 401,
            );
        }

        $business = DB::table('businesses')
            ->where('business_id', (int) $businessId)
            ->whereNull('deleted_at')
            ->first();

        if ($business === null || ! $business->is_active) {
            return ApiEnvelope::error(
                code: 'tenancy.business_inactive',
                messageKey: 'tenancy.errors.inactive',
                message: 'Business account is inactive or not found.',
                status: 404,
            );
        }

        Context::add('business_id', (int) $business->business_id);
        Context::add('writer_epoch', (int) $business->writer_epoch);
        Context::add('db_connection_name', (string) $business->db_connection_name);
        Context::add('actor_user_id', $user?->user_id ?? $user?->id ?? null);
        Context::add('actor_type', $apiClientBusinessId !== null ? 'api_client' : 'user');

        if ($request->hasHeader('X-Branch-Id')) {
            $branchId = (int) $request->header('X-Branch-Id');
            $branchExists = DB::table('branches')
                ->where('business_id', (int) $business->business_id)
                ->where('branch_id', $branchId)
                ->whereNull('deleted_at')
                ->exists();

            if (! $branchExists) {
                return ApiEnvelope::error(
                    code: 'tenancy.branch_out_of_scope',
                    messageKey: 'tenancy.errors.branch_invalid',
                    message: 'Requested branch does not belong to your business.',
                    status: 404,
                );
            }
            Context::add('branch_id', $branchId);
        }

        return $next($request);
    }
}
