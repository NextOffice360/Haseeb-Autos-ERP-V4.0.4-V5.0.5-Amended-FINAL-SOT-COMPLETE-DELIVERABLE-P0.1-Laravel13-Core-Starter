<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Core\Audit\AuditLogger;
use Illuminate\Console\Command;

/**
 * R-6 / H-3: Cryptographically verifies the SHA-256 hash chain in audit_events for a tenant.
 */
final class VerifyAuditChainCommand extends Command
{
    protected $signature = 'erp:audit:verify-chain {business_id : Tenant business_id to verify}';

    protected $description = 'Verify SHA-256 hash-chain integrity of audit_events for a tenant.';

    public function handle(AuditLogger $audit): int
    {
        $res = $audit->verifyChain((int) $this->argument('business_id'));
        if (! $res['valid']) {
            $this->error('AUDIT CHAIN BROKEN at audit_ids: ' . implode(', ', $res['broken_audit_ids']));

            return self::FAILURE;
        }

        $this->info("PASS: Verified {$res['checked']} hash-chained audit records with zero tampering.");

        return self::SUCCESS;
    }
}
