<?php

declare(strict_types=1);

namespace Modules\Identity\Actions;

use App\Core\Audit\AuditLogger;
use App\Core\Outbox\OutboxPublisher;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Issues a scoped API Key / MCP Client Key (SCR-API-MCP-KEYS, AM-53).
 * Returns the plaintext secret ONCE; persists ONLY the SHA-256 hash.
 */
final class IssueApiClientKeyAction
{
    public function __construct(
        private readonly AuditLogger $audit,
        private readonly OutboxPublisher $outbox,
    ) {}

    /**
     * @param  array{name: string, client_type: string, scopes: list<string>, mcp_tool_whitelist?: list<string>, rate_limit_per_min?: int, expires_in_days?: int}  $input
     * @return array<string, mixed>
     */
    public function execute(int $businessId, int $actorUserId, array $input): array
    {
        $prefix = match ($input['client_type']) {
            'external_mcp' => 'hbc_mcp_',
            'sandbox' => 'hbc_test_',
            default => 'hbc_live_',
        };

        $plainKey = $prefix . Str::random(40);
        $hash = hash('sha256', $plainKey);
        $ulid = (string) Str::ulid();
        $expiresAt = isset($input['expires_in_days'])
            ? now('UTC')->addDays((int) $input['expires_in_days'])
            : now('UTC')->addDays(180);

        DB::transaction(function () use ($businessId, $actorUserId, $ulid, $prefix, $hash, $input, $expiresAt): void {
            DB::table('api_clients')->insert([
                'business_id' => $businessId,
                'ulid' => $ulid,
                'name' => $input['name'],
                'client_type' => $input['client_type'],
                'key_prefix' => $prefix,
                'key_hash_sha256' => $hash,
                'scopes_json' => json_encode($input['scopes'], JSON_THROW_ON_ERROR),
                'mcp_tool_whitelist' => json_encode($input['mcp_tool_whitelist'] ?? [], JSON_THROW_ON_ERROR),
                'rate_limit_per_min' => (int) ($input['rate_limit_per_min'] ?? 120),
                'expires_at' => $expiresAt,
                'created_by' => $actorUserId,
                'created_at' => now('UTC'),
                'updated_at' => now('UTC'),
            ]);

            $this->audit->record($businessId, 'security.api_key.issued', 'api_client', $ulid, [], [
                'name' => $input['name'],
                'client_type' => $input['client_type'],
                'scopes' => $input['scopes'],
            ]);

            $this->outbox->publish($businessId, 'security.api_key.issued', [
                'client_ulid' => $ulid,
                'client_type' => $input['client_type'],
            ]);
        });

        $mcpEndpoint = rtrim((string) config('erp.domain'), '/') . "/mcp/client/{$ulid}";

        return [
            'ulid' => $ulid,
            'name' => $input['name'],
            'client_type' => $input['client_type'],
            'plain_secret_shown_once' => $plainKey,
            'expires_at' => $expiresAt->toIso8601String(),
            'config_snippets' => [
                'claude_desktop' => [
                    'mcpServers' => [
                        'haseeb-autos-erp' => [
                            'url' => $mcpEndpoint,
                            'transport' => 'streamable-http',
                            'headers' => ['Authorization' => "Bearer {$plainKey}"],
                        ],
                    ],
                ],
                'cursor_mcp' => [
                    'mcpServers' => [
                        'haseeb-autos-erp' => [
                            'url' => $mcpEndpoint,
                            'headers' => ['Authorization' => "Bearer {$plainKey}"],
                        ],
                    ],
                ],
            ],
        ];
    }
}
