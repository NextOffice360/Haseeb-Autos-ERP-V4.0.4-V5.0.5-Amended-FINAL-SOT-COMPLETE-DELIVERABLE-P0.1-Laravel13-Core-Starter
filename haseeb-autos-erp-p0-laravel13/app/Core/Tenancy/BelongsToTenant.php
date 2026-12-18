<?php

declare(strict_types=1);

namespace App\Core\Tenancy;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Context;
use RuntimeException;

/**
 * Mandatory Row-Level Tenant Scope (ADR-002, AM-28, AM-38).
 * Every business-owned Eloquent Model MUST use this trait so unscoped queries fail closed.
 */
trait BelongsToTenant
{
    public static function bootBelongsToTenant(): void
    {
        static::addGlobalScope('tenant_business_id', static function (Builder $builder): void {
            $businessId = Context::get('business_id');
            if ($businessId !== null) {
                $builder->where($builder->getModel()->getTable() . '.business_id', (int) $businessId);
            }
        });

        static::creating(static function (Model $model): void {
            if (empty($model->getAttribute('business_id'))) {
                $businessId = Context::get('business_id');
                if ($businessId === null) {
                    throw new RuntimeException('Cannot create tenant-owned record without active business_id in Context.');
                }
                $model->setAttribute('business_id', (int) $businessId);
            }
        });
    }
}
