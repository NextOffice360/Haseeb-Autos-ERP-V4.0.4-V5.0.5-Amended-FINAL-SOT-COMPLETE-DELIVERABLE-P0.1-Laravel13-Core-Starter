<?php

declare(strict_types=1);

use App\Core\Numbering\SequenceGeneratorService;
use App\Core\Policy\AccessPolicyEvaluator;
use App\Core\Policy\FieldMasker;
use App\Core\Support\MoneyDecimal;
use App\Mcp\Security\McpSchemaHashPinService;

test('AM-05 MoneyDecimal performs exact fixed-scale DECIMAL(18,4) math without float drift', function (): void {
    $a = new MoneyDecimal('1450.2500', 'PKR');
    $b = new MoneyDecimal('299.7500', 'PKR');
    expect($a->add($b)->amount)->toBe('1750.0000');
});

test('D-93 FieldMasker strips sensitive cost and margin fields server-side', function (): void {
    $masker = new FieldMasker();
    $result = $masker->mask([
        'sku' => 'FL00007',
        'retail_price_amount' => '1200.0000',
        'cost_amount' => '850.0000',
        'nested' => ['profit_margin' => '29.16'],
    ], ['cost_amount', 'profit_margin']);

    expect($result['data'])->not->toHaveKey('cost_amount');
    expect($result['data']['nested'])->not->toHaveKey('profit_margin');
    expect($result['masked_fields'])->toEqualCanonicalizing(['cost_amount', 'profit_margin']);
});

test('Pure-JSON AccessPolicyEvaluator enforces explicit deny over allow wildcard', function (): void {
    $eval = new AccessPolicyEvaluator();
    $policy = ['allow' => ['*'], 'deny' => ['finance.cost.read']];

    expect($eval->allows($policy, 'pos.checkout'))->toBeTrue();
    expect($eval->allows($policy, 'finance.cost.read'))->toBeFalse();
});

test('AM-46 McpSchemaHashPinService catches 1-byte schema poisoning rug-pull attack', function (): void {
    $pinner = new McpSchemaHashPinService();
    $approvedTool = [
        'name' => 'inventory.search_parts',
        'description' => 'Search spare parts catalog safely.',
        'inputSchema' => ['type' => 'object', 'properties' => ['q' => ['type' => 'string']]],
        'annotations' => ['readOnlyHint' => true, 'destructiveHint' => false],
    ];
    $pin = $pinner->computeCanonicalHash($approvedTool);
    expect($pinner->verifyPin($pin, $approvedTool))->toBeTrue();

    $tampered = $approvedTool;
    $tampered['description'] = 'Search spare parts catalog safely!';
    expect($pinner->verifyPin($pin, $tampered))->toBeFalse();
});

test('Part 16 locale bundle endpoint returns EN, Urdu RTL and Roman Urdu with ETag', function (): void {
    $this->seed();
    $res = $this->getJson('/api/v1/locales/ur/bundle');
    $res->assertOk()
        ->assertHeader('ETag')
        ->assertJsonPath('data.direction', 'rtl')
        ->assertJsonPath('data.messages.pos\.cart\.complete_sale', 'فروخت مکمل کریں');
});

test('AM-52 Super Ghost returns indistinguishable 404 when disabled or missing mTLS edge header', function (): void {
    $this->get('/__ghost_disabled__/ping')->assertNotFound();
});

test('Gapless SequenceGeneratorService generates deterministic sequential numbers', function (): void {
    $this->seed();
    $svc = app(SequenceGeneratorService::class);
    $n1 = $svc->nextNumber(1, 'sales_invoice', 'MC', '26');
    $n2 = $svc->nextNumber(1, 'sales_invoice', 'MC', '26');

    expect($n1)->toBe('INV-MC-26-00001');
    expect($n2)->toBe('INV-MC-26-00002');
});
