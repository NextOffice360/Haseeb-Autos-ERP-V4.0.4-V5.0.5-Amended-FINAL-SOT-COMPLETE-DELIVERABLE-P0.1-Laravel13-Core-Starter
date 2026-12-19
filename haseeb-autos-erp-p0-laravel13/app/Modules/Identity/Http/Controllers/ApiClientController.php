<?php

declare(strict_types=1);

namespace Modules\Identity\Http\Controllers;

use App\Core\Audit\AuditLogger;
use App\Core\Support\ApiEnvelope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Modules\Identity\Actions\IssueApiClientKeyAction;
use Modules\Identity\Models\ApiClient;

final class ApiClientController
{
    public function index(Request $request): JsonResponse
    {
        $maxLimit = (int) config('erp.max_pagination_limit', 100);
        $perPage = min(max(1, (int) $request->query('per_page', 25)), $maxLimit);

        // Automatically scoped to Context::get('business_id') via BelongsToTenant!
        $page = ApiClient::query()
            ->select(['ulid', 'name', 'client_type', 'key_prefix', 'scopes_json', 'mcp_tool_whitelist', 'ip_allowlist_json', 'rate_limit_per_min', 'expires_at', 'revoked_at', 'created_at'])
            ->orderByDesc('client_id')
            ->cursorPaginate($perPage);

        return ApiEnvelope::ok($page->items(), 200, [
            'per_page' => $perPage,
            'next_cursor' => $page->nextCursor()?->encode(),
            'has_more' => $page->hasMorePages(),
        ]);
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
            'ip_allowlist' => ['sometimes', 'array'],
            'ip_allowlist.*' => ['string', 'max:45'],
            'rate_limit_per_min' => ['sometimes', 'integer', 'min:1', 'max:5000'],
            'expires_in_days' => ['sometimes', 'integer', 'min:1', 'max:730'],
        ]);

        $businessId = (int) Context::get('business_id');
        $actorUserId = (int) Context::get('actor_user_id', 0);

        return ApiEnvelope::ok($action->execute($businessId, $actorUserId, $validated), 201);
    }

    public function revoke(string $ulid, AuditLogger $audit): JsonResponse
    {
        $client = ApiClient::query()->where('ulid', $ulid)->whereNull('revoked_at')->first();
        if ($client === null) {
            return ApiEnvelope::error('api_client.not_found', 'security.errors.key_not_found', 'API key not found.', 404);
        }

        $client->revoked_at = now('UTC');
        $client->save();

        $audit->record((int) Context::get('business_id'), 'security.api_key.revoked', 'api_client', $ulid);

        return ApiEnvelope::ok(['ulid' => $ulid, 'revoked' => true]);
    }
}
