<?php

declare(strict_types=1);

namespace Modules\Inventory\Services;

use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;

/**
 * AM-26 Canonical Ascending-Order Stock Locking + Bounded Deadlock Retry.
 * Prevents InnoDB/PostgreSQL deadlocks on concurrent POS + Marketplace + Van writes.
 */
final class StockLockService
{
    /**
     * @param  list<array{product_id: int, location_id: int}>  $targets
     */
    public function withCanonicalLocks(int $businessId, array $targets, callable $callback, int $maxAttempts = 3): mixed
    {
        usort($targets, static fn (array $a, array $b): int => [$a['product_id'], $a['location_id']] <=> [$b['product_id'], $b['location_id']]);

        $attempt = 0;
        while (true) {
            $attempt++;
            try {
                return DB::transaction(static function () use ($businessId, $targets, $callback): mixed {
                    foreach ($targets as $t) {
                        DB::table('stock_levels')
                            ->where('business_id', $businessId)
                            ->where('product_id', $t['product_id'])
                            ->where('location_id', $t['location_id'])
                            ->lockForUpdate()
                            ->get();
                    }

                    return $callback();
                });
            } catch (QueryException $e) {
                $sqlState = (string) ($e->errorInfo[0] ?? '');
                if ($attempt >= $maxAttempts || ! in_array($sqlState, ['40001', '40P01'], true)) {
                    throw $e;
                }
                usleep(50_000 * $attempt);
            }
        }
    }
}
