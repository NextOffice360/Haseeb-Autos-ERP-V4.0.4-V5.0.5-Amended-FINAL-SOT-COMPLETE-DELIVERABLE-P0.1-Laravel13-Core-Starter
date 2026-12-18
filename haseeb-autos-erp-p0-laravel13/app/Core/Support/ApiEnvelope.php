<?php

declare(strict_types=1);

namespace App\Core\Support;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Context;

/**
 * Canonical OpenAPI 3.1.0 Response Envelope (Backend PRD §4.3).
 * Identical across Laravel 13, NestJS, and ASP.NET Core services.
 */
final class ApiEnvelope
{
    public static function ok(mixed $data, int $status = 200, array $meta = [], array $warnings = []): JsonResponse
    {
        return response()->json([
            'data' => $data,
            'meta' => array_merge([
                'request_ulid' => Context::get('request_ulid'),
                'tenant_epoch' => Context::get('writer_epoch', 1),
            ], $meta),
            'warnings' => $warnings,
        ], $status);
    }

    public static function error(
        string $code,
        string $messageKey,
        string $message,
        int $status = 422,
        array $details = [],
        array $headers = [],
    ): JsonResponse {
        return response()->json([
            'error' => [
                'code' => $code,
                'message_key' => $messageKey,
                'message' => $message,
                'details' => $details,
            ],
            'meta' => [
                'request_ulid' => Context::get('request_ulid'),
            ],
        ], $status, $headers);
    }
}
