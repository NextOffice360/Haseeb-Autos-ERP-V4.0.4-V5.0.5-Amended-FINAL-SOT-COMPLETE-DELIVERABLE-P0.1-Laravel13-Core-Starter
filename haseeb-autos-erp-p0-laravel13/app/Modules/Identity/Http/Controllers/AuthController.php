<?php

declare(strict_types=1);

namespace Modules\Identity\Http\Controllers;

use App\Core\Audit\AuditLogger;
use App\Core\Support\ApiEnvelope;
use App\Core\Tenancy\TenantDb;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Modules\Identity\Models\User;

/**
 * R-5 / H-4 / FIX-1 / AM-39: Core Sanctum Authentication, Device PAT Enrollment & Offline Operator PIN Switch.
 */
final class AuthController
{
    public function login(Request $request, AuditLogger $audit): JsonResponse
    {
        $v = $request->validate([
            'business_slug' => ['required', 'string', 'max:100'],
            'identifier' => ['required', 'string', 'max:160'],
            'password' => ['required', 'string'],
            'device_name' => ['sometimes', 'string', 'max:100'],
        ]);

        $business = DB::table('businesses')
            ->where('slug', $v['business_slug'])
            ->where('is_active', true)
            ->whereNull('deleted_at')
            ->first();

        if ($business === null) {
            return ApiEnvelope::error('auth.invalid_credentials', 'auth.errors.invalid_credentials', 'Invalid credentials.', 401);
        }

        $user = User::withoutGlobalScopes()
            ->where('business_id', (int) $business->business_id)
            ->where('identifier', $v['identifier'])
            ->where('is_active', true)
            ->first();

        if ($user === null || ! Hash::check($v['password'], (string) $user->password_hash)) {
            return ApiEnvelope::error('auth.invalid_credentials', 'auth.errors.invalid_credentials', 'Invalid credentials.', 401);
        }

        $tokenName = (string) ($v['device_name'] ?? 'web-session');
        $token = $user->createToken($tokenName, ['*'], now('UTC')->addDays(7));

        $audit->record((int) $business->business_id, 'auth.login', 'user', (string) $user->ulid, [], [
            'device_name' => $tokenName,
            'ip' => $request->ip(),
        ]);

        return ApiEnvelope::ok([
            'token_type' => 'Bearer',
            'access_token' => $token->plainTextToken,
            'user' => [
                'ulid' => $user->ulid,
                'full_name' => $user->full_name,
                'identifier' => $user->identifier,
                'role_code' => $user->role_code,
                'business_id' => (int) $user->business_id,
            ],
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $role = TenantDb::table('roles')
            ->where('role_code', $user->role_code)
            ->first();

        return ApiEnvelope::ok([
            'ulid' => $user->ulid,
            'full_name' => $user->full_name,
            'identifier' => $user->identifier,
            'role_code' => $user->role_code,
            'role_display_name' => $role->display_name ?? ucfirst((string) $user->role_code),
            'access_policy' => $role !== null ? json_decode((string) $role->access_policy_json, true) : ['allow' => [], 'deny' => []],
            'hidden_fields' => $role !== null ? json_decode((string) $role->hidden_fields_json, true) : [],
        ]);
    }

    public function logout(Request $request, AuditLogger $audit): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $user->currentAccessToken()?->delete();
        $audit->record((int) Context::get('business_id'), 'auth.logout', 'user', (string) $user->ulid);

        return ApiEnvelope::ok(['logged_out' => true]);
    }

    /**
     * AM-39: Enroll an offline-capable POS/Mobile device with PAT expiry >= max_offline_days.
     */
    public function enrollDevice(Request $request, AuditLogger $audit): JsonResponse
    {
        $v = $request->validate([
            'branch_id' => ['required', 'integer'],
            'device_code' => ['required', 'string', 'max:80'],
            'platform' => ['required', 'string', 'in:web_pos,capacitor_android,capacitor_ios,tauri_desktop'],
            'max_offline_days' => ['sometimes', 'integer', 'min:1', 'max:30'],
            'operator_pin' => ['sometimes', 'string', 'min:4', 'max:12'],
        ]);

        /** @var User $user */
        $user = $request->user();
        $businessId = (int) Context::get('business_id');
        $branchValid = TenantDb::table('branches')->where('branch_id', (int) $v['branch_id'])->exists();
        if (! $branchValid) {
            return ApiEnvelope::error('tenancy.branch_out_of_scope', 'tenancy.errors.branch_invalid', 'Invalid branch.', 404);
        }

        $maxOfflineDays = (int) ($v['max_offline_days'] ?? 7);
        $deviceUlid = (string) Str::ulid();
        $now = now('UTC');

        $deviceId = DB::table('devices')->insertGetId([
            'business_id' => $businessId,
            'branch_id' => (int) $v['branch_id'],
            'ulid' => $deviceUlid,
            'device_code' => $v['device_code'],
            'platform' => $v['platform'],
            'max_offline_days' => $maxOfflineDays,
            'created_at' => $now,
            'updated_at' => $now,
        ], 'device_id');

        if (! empty($v['operator_pin'])) {
            DB::table('device_operator_verifiers')->insert([
                'business_id' => $businessId,
                'device_id' => $deviceId,
                'user_id' => (int) $user->user_id,
                'pin_verifier_hash' => Hash::make((string) $v['operator_pin']),
                'expires_at' => $now->copy()->addDays($maxOfflineDays + 1),
                'created_at' => $now,
            ]);
        }

        $deviceToken = $user->createToken('device:' . $v['device_code'], ['device:sync', 'pos:operate'], $now->copy()->addDays($maxOfflineDays + 1));
        $audit->record($businessId, 'security.device.enrolled', 'device', $deviceUlid, [], ['device_code' => $v['device_code'], 'max_offline_days' => $maxOfflineDays]);

        return ApiEnvelope::ok([
            'device_ulid' => $deviceUlid,
            'device_code' => $v['device_code'],
            'max_offline_days' => $maxOfflineDays,
            'device_pat_shown_once' => $deviceToken->plainTextToken,
        ], 201);
    }
}
