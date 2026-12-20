<?php
declare(strict_types=1);
namespace Modules\Catalogue\Data;

use Illuminate\Http\Request;

/**
 * AM-34 immutable cross-module DTO (AM-05 DECIMAL strings — zero floats).
 */
final readonly class CreateProductData
{
    public function __construct(
        public string $sku,
        public string $nameEn,
        public ?string $nameUr,
        public string $retailPriceAmount,
        public string $wholesaleAmount,
    ) {}

    public static function fromRequest(Request $request): self
    {
        $v = $request->validate([
            'sku' => ['required', 'string', 'max:80'],
            'name_en' => ['required', 'string', 'max:220'],
            'name_ur' => ['nullable', 'string', 'max:220'],
            'retail_price_amount' => ['required', 'numeric', 'min:0'],
            'wholesale_amount' => ['required', 'numeric', 'min:0'],
        ]);

        return new self(
            sku: $v['sku'],
            nameEn: $v['name_en'],
            nameUr: $v['name_ur'] ?? null,
            retailPriceAmount: (string) $v['retail_price_amount'],
            wholesaleAmount: (string) $v['wholesale_amount'],
        );
    }
}
