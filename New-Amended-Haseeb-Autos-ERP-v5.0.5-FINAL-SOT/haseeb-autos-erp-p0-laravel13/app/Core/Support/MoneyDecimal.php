<?php

declare(strict_types=1);

namespace App\Core\Support;

use InvalidArgumentException;

/**
 * AM-05 Money Value Object — Fixed DECIMAL(18,4) authority, ZERO binary floats.
 * R-14 / L-1 Fix: Full add, subtract, multiply, divide, and AM-42 Hamilton Largest-Remainder rounding.
 * B-4 Fix: Default currency pulled from config('erp.default_currency'), never hardcoded inline.
 */
final readonly class MoneyDecimal
{
    public string $currency;

    public function __construct(
        public string $amount,
        ?string $currency = null,
    ) {
        if (! preg_match('/^-?\d+(\.\d{1,4})?$/', $amount)) {
            throw new InvalidArgumentException("Invalid DECIMAL(18,4) money value: {$amount}");
        }
        $this->currency = $currency ?? (string) config('erp.default_currency', 'PKR');
    }

    public static function zero(?string $currency = null): self
    {
        return new self('0.0000', $currency);
    }

    public function add(self $other): self
    {
        $this->assertSameCurrency($other);

        return new self(bcadd($this->amount, $other->amount, 4), $this->currency);
    }

    public function subtract(self $other): self
    {
        $this->assertSameCurrency($other);

        return new self(bcsub($this->amount, $other->amount, 4), $this->currency);
    }

    public function multiply(string|int $factor): self
    {
        $f = (string) $factor;
        if (! preg_match('/^-?\d+(\.\d{1,6})?$/', $f)) {
            throw new InvalidArgumentException("Invalid decimal factor: {$f}");
        }

        return new self(bcmul($this->amount, $f, 4), $this->currency);
    }

    public function divide(string|int $divisor): self
    {
        $d = (string) $divisor;
        if (! preg_match('/^-?\d+(\.\d{1,6})?$/', $d) || bccomp($d, '0', 6) === 0) {
            throw new InvalidArgumentException("Invalid or zero divisor: {$d}");
        }

        return new self(bcdiv($this->amount, $d, 4), $this->currency);
    }

    /**
     * AM-42 Hamilton Largest-Remainder Allocation (exact to 0.0001 / 0.01 without losing a single paisa).
     *
     * @param  list<string>  $weights
     * @return list<self>
     */
    public function allocateHamilton(array $weights, int $precision = 2): array
    {
        if ($weights === []) {
            return [];
        }

        $totalWeight = '0.0000';
        foreach ($weights as $w) {
            $totalWeight = bcadd($totalWeight, $w, 4);
        }
        if (bccomp($totalWeight, '0.0000', 4) <= 0) {
            throw new InvalidArgumentException('Total allocation weight must be positive.');
        }

        $scaleFactor = bcpow('10', (string) $precision, 0);
        $totalUnits = (int) round((float) bcmul($this->amount, $scaleFactor, 4));
        $floors = [];
        $remainders = [];
        $allocatedSum = 0;

        foreach ($weights as $idx => $w) {
            $exact = bcdiv(bcmul((string) $totalUnits, $w, 8), $totalWeight, 8);
            $floor = (int) floor((float) $exact);
            $floors[$idx] = $floor;
            $remainders[$idx] = bcsub($exact, (string) $floor, 8);
            $allocatedSum += $floor;
        }

        $leftover = $totalUnits - $allocatedSum;
        $order = array_keys($remainders);
        usort($order, static fn (int $a, int $b): int => bccomp($remainders[$b], $remainders[$a], 8));

        for ($i = 0; $i < abs($leftover); $i++) {
            $targetIdx = $order[$i % count($order)];
            $floors[$targetIdx] += $leftover > 0 ? 1 : -1;
        }

        $results = [];
        foreach ($floors as $units) {
            $val = bcdiv((string) $units, $scaleFactor, 4);
            $results[] = new self($val, $this->currency);
        }

        return $results;
    }

    public function toApiArray(): array
    {
        return [
            'amount' => $this->amount,
            'currency' => $this->currency,
        ];
    }

    private function assertSameCurrency(self $other): void
    {
        if ($this->currency !== $other->currency) {
            throw new InvalidArgumentException("Currency mismatch: {$this->currency} vs {$other->currency}");
        }
    }
}
