<?php

declare(strict_types=1);

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

/**
 * Re-Audit R-21 / E-4 Polish: Purges revoked API client rows older than retention threshold
 * (preserving hash-chained audit_events permanently!).
 */
final class PruneRevokedApiClientsCommand extends Command
{
    protected $signature = 'erp:api-clients:prune-revoked {--days=90 : Retain revoked API client rows for N days before purge}';

    protected $description = 'Prune revoked api_clients rows older than the configured retention period.';

    public function handle(): int
    {
        $days = max(1, (int) $this->option('days'));
        $cutoff = now('UTC')->subDays($days);

        $deleted = DB::table('api_clients')
            ->whereNotNull('revoked_at')
            ->where('revoked_at', '<', $cutoff)
            ->delete();

        $this->info("Pruned {$deleted} revoked api_clients record(s) older than {$days} days.");

        return self::SUCCESS;
    }
}
