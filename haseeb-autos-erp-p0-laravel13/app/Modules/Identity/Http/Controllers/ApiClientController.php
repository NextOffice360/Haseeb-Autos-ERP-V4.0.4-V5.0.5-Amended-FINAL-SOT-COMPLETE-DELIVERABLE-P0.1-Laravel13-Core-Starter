<?php

declare(strict_types=1);

namespace Modules\Identity\Http\Controllers;

use App\Core\Audit\AuditLogger;
use App\Core\Support\ApiEnvelope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use Modules\Identity\Actions\IssueApiClientKeyAction;

/**
 * AM-20 Per-Module Controller for SCR-API-MCP-KEYS (AM-53).
 */
final class ApiClientController
{
    public function index(): JsonResponse
    {
        $businessId = (int) Context::get('business_id');
        $clients = DB::table('api_clients')
            ->where('business_id', $businessId)
            ->select(['ulid', 'name', 'client_type', 'key_prefix', 'scopes_json', 'mcp_tool_whitelist', 'rate_limit_per_min', 'expires_at', 'revoked_at', 'created_at'])
            ->orderByDesc('client_id')
            ->get();

        return ApiEnvelope::ok($clients);
    }

    public function store(Request $request, IssueApiClientKeyAction $action): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:140'],
            'client_type' => ['required', 'string', 'in:rest_client,external_mcp,oauth_app,webhook_consumer,plugin_addon,sandbox'],
            'scopes' => ['required', 'array', 'min:1'],
            'scopes.*' => ['string', 'max:80'],
            'mcp_tool_whitelist' => ['sometimes', 'array'],
            'mcp_tool_whitelist.*' => ['string', 'max:140'],
            'rate_limit_per_min' => ['sometimes', 'integer', 'min:10', 'max:5000'],
            'expires_in_days' => ['sometimes', 'integer', 'min:1', 'max:730'],
        ]);

        $businessId = (int) Context::get('business_id');
        $actorUserId = (int) Context::get('actor_user_id', 0);

        return ApiEnvelope::ok($action->execute($businessId, $actorUserId, $validated), 201);
    }

    public function revoke(string $ulid, AuditLogger $audit): JsonResponse
    {
        $businessId = (int) Context::get('business_id');
        $updated = DB::table('api_clients')
            ->where('business_id', $businessId)
            ->where('ulid', $ulid)
            ->whereNull('revoked_at')
            ->update(['revoked_at' => now('UTC'), 'updated_at' => now('UTC')]);

        if ($updated === 0) {
            return ApiEnvelope::error('api_client.not_found', 'security.errors.key_not_found', 'API key not found.', 404);
        }

        $audit->record($businessId, 'security.api_key.revoked', 'api_client', $ulid);

        return ApiEnvelope::ok(['ulid' => $ulid, 'revoked' => true]);
    }
}
