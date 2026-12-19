<?php

declare(strict_types=1);

namespace Modules\Integrations\Services;

use App\Core\Audit\AuditLogger;
use App\Core\Outbox\OutboxPublisher;
use App\Core\Security\CanonicalSchemaHasher;
use Illuminate\Support\Facades\DB;

/**
 * R-8 / M-2 Fix: Wires CanonicalSchemaHasher to mcp_tool_hash_pins & mcp_servers_external.
 * Uses strict business_id scoping on EVERY query (AM-38 + lint-tenant-queries.php compliant)
 * and depends ONLY on App\Core (zero Deptrac violation).
 */
final class McpPinVerificationService
{
    public function __construct(
        private readonly CanonicalSchemaHasher $hasher,
        private readonly AuditLogger $audit,
        private readonly OutboxPublisher $outbox,
    ) {}

    /**
     * @param  array<string, mixed>  $liveToolDefinition
     */
    public function verifyOrQuarantine(int $businessId, int $extServerId, string $toolName, array $liveToolDefinition): bool
    {
        $pin = DB::table('mcp_tool_hash_pins')
            ->where('business_id', $businessId)
            ->where('ext_server_id', $extServerId)
            ->where('tool_name', $toolName)
            ->whereNull('quarantined_at')
            ->first();

        if ($pin === null) {
            return false;
        }

        if ($this->hasher->verifyPin((string) $pin->canonical_sha256, $liveToolDefinition)) {
            return true;
        }

        DB::transaction(function () use ($businessId, $extServerId, $toolName, $pin): void {
            $now = now('UTC');
            DB::table('mcp_tool_hash_pins')
                ->where('business_id', $businessId)
                ->where('pin_id', $pin->pin_id)
                ->update(['quarantined_at' => $now]);

            DB::table('mcp_servers_external')
                ->where('business_id', $businessId)
                ->where('ext_server_id', $extServerId)
                ->update(['status' => 'QUARANTINED', 'updated_at' => $now]);

            $this->audit->record($businessId, 'mcp.schema_pin.tamper_detected', 'mcp_tool_pin', str_pad((string) $pin->pin_id, 26, '0', STR_PAD_LEFT), [], [
                'ext_server_id' => $extServerId,
                'tool_name' => $toolName,
            ]);

            $this->outbox->publish($businessId, 'mcp.schema_pin.tamper_detected', [
                'ext_server_id' => $extServerId,
                'tool_name' => $toolName,
            ]);
        });

        return false;
    }
}
