<?php
declare(strict_types=1);
namespace App\Mcp\Tools;

use App\Core\Contracts\ProductSearchContract;
use Laravel\Mcp\Server\Tool;

final class SearchPartsTool extends Tool
{
    public string $name = 'inventory.search_parts';
    public string $description = 'Hybrid RAG (BM25 + MariaDB 11.8 Vector RRF) spare-part search with live 3-state stock. Strips cost_amount per D-93.';

    public function __construct(private readonly ProductSearchContract $search) {}

    public function handle(array $arguments): array
    {
        $businessId = (int) request()->attributes->get('tenant.business_id');
        $rows = $this->search->searchHybrid($businessId, (string) ($arguments['query'] ?? ''), $arguments['filters'] ?? []);
        return array_map(static function (array $row): array {
            unset($row['cost_amount'], $row['profit_margin']);
            return $row;
        }, $rows);
    }
}
