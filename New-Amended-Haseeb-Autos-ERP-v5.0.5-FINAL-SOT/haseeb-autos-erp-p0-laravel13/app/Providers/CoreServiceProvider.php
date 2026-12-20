<?php

declare(strict_types=1);

namespace App\Providers;

use App\Console\Commands\ProcessOutboxCommand;
use App\Console\Commands\PruneRevokedApiClientsCommand;
use App\Console\Commands\VerifyAuditChainCommand;
use App\Core\Audit\AuditLogger;
use App\Core\Numbering\SequenceGeneratorService;
use App\Core\Outbox\OutboxDrainerService;
use App\Core\Outbox\OutboxPublisher;
use App\Core\Policy\AccessPolicyEvaluator;
use App\Core\Policy\FieldMasker;
use App\Core\Security\CanonicalSchemaHasher;
use App\Mcp\Security\McpSchemaHashPinService;
use Illuminate\Support\ServiceProvider;

final class CoreServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(FieldMasker::class);
        $this->app->singleton(AccessPolicyEvaluator::class);
        $this->app->singleton(SequenceGeneratorService::class);
        $this->app->singleton(AuditLogger::class);
        $this->app->singleton(OutboxPublisher::class);
        $this->app->singleton(OutboxDrainerService::class);
        $this->app->singleton(CanonicalSchemaHasher::class);
        $this->app->singleton(McpSchemaHashPinService::class);
    }

    public function boot(): void
    {
        if ($this->app->runningInConsole()) {
            $this->commands([
                ProcessOutboxCommand::class,
                VerifyAuditChainCommand::class,
                PruneRevokedApiClientsCommand::class,
            ]);
        }
    }
}
