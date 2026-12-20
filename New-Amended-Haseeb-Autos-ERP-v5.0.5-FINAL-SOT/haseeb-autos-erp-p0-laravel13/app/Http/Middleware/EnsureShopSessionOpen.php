<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Core\Support\ApiEnvelope;
use App\Core\Tenancy\TenantDb;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Symfony\Component\HttpFoundation\Response;

final class EnsureShopSessionOpen
{
    public function handle(Request $request, Closure $next): Response
    {
        $branchId = Context::get('branch_id');

        if ($branchId === null) {
            return ApiEnvelope::error(
                code: 'pos.branch_header_required',
                messageKey: 'pos.errors.branch_required',
                message: 'X-Branch-Id header is required for counter operations.',
                status: 422,
            );
        }

        $openSession = TenantDb::table('cash_sessions')
            ->where('branch_id', (int) $branchId)
            ->where('state', 'OPEN')
            ->first();

        if ($openSession === null) {
            return ApiEnvelope::error(
                code: 'SHOP_SESSION_CLOSED',
                messageKey: 'pos.errors.shift_closed',
                message: 'Shift is closed. Open a cash session before performing billing or cash actions.',
                status: 423,
            );
        }

        Context::add('cash_session_id', (int) $openSession->session_id);

        return $next($request);
    }
}
