<?php

declare(strict_types=1);

namespace App\Core\Support;

use InvalidArgumentException;

/**
 * AM-05 Money Value Object — Fixed DECIMAL(18,4) authority, ZERO binary floats.
 * Transport minor-unit conversions happen strictly at gateway adapters.
 */
final readonly class MoneyDecimal
{
    public function __construct(
        public string $amount,
        public string $currency = 'PKR',
    ) {
        if (! preg_match('/^-?\d+(\.\d{1,4})?$/', $amount)) {
            throw new InvalidArgumentException("Invalid DECIMAL(18,4) money value: {$amount}");
        }
    }

    public static function zero(string $currency = 'PKR'): self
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
