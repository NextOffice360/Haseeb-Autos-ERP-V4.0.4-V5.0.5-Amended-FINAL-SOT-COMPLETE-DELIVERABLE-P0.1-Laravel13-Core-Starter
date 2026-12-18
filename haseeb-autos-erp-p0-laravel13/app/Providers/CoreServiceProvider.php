<?php

declare(strict_types=1);

namespace App\Providers;

use App\Core\Audit\AuditLogger;
use App\Core\Numbering\SequenceGeneratorService;
use App\Core\Outbox\OutboxPublisher;
use App\Core\Policy\AccessPolicyEvaluator;
use App\Core\Policy\FieldMasker;
use App\Mcp\Security\McpSchemaHashPinService;
use Illuminate\Support\ServiceProvider;

/**
 * Octane-Safe Service Registration (AM-16): pure stateless services only.
 * Tenant/branch/epoch state NEVER stored inside singletons — always via Laravel Context.
 */
final class CoreServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(FieldMasker::class);
        $this->app->singleton(AccessPolicyEvaluator::class);
        $this->app->singleton(SequenceGeneratorService::class);
        $this->app->singleton(AuditLogger::class);
        $this->app->singleton(OutboxPublisher::class);
        $this->app->singleton(McpSchemaHashPinService::class);
    }
}
