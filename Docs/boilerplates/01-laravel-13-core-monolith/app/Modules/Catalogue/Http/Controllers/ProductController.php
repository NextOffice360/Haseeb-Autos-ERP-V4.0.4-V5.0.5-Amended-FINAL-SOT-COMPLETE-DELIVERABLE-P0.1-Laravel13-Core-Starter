<?php
declare(strict_types=1);
namespace Modules\Catalogue\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Modules\Catalogue\Actions\CreateProductAction;
use Modules\Catalogue\Data\CreateProductData;

/**
 * AM-20 compliant per-module thin controller: Validate -> Authorize -> Delegate Action -> Field-Masked Resource.
 */
final class ProductController
{
    public function store(Request $request, CreateProductAction $action): JsonResponse
    {
        $businessId = (int) $request->attributes->get('tenant.business_id');
        $dto = CreateProductData::fromRequest($request);
        $created = $action->execute($businessId, $dto);
        return response()->json(['data' => $created], 201);
    }
}
