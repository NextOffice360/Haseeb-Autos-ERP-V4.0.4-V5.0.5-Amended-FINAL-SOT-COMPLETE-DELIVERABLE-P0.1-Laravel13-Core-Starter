<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Core\Outbox\OutboxDrainerService;
use Illuminate\Console\Command;

/**
 * R-7 / M-1 / AM-15: Cron-safe Transactional Outbox Drainer for Profile 1 Shared Hosting & VPS.
 */
final class ProcessOutboxCommand extends Command
{
    protected $signature = 'erp:outbox:process {--limit=100 : Maximum events to process per run}';

    protected $description = 'Drain pending transactional outbox events, sign HMAC webhooks, retry or dead-letter.';

    public function handle(OutboxDrainerService $drainer): int
    {
        $stats = $drainer->drain((int) $this->option('limit'));
        $this->info(sprintf(
            'Outbox drained: processed=%d delivered=%d retried=%d dead_lettered=%d',
            $stats['processed'],
            $stats['delivered'],
            $stats['retried'],
            $stats['dead_lettered'],
        ));

        return self::SUCCESS;
    }
}
