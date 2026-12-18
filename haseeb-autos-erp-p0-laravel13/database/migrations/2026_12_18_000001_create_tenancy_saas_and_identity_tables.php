<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Phase P0 Migration #1 — Layer 1 Tenancy, Module #1 SaaS-Control, Branches, Users, Roles & Devices.
 * Strictly obeys AM-05 (DECIMAL 18,4), AM-06 (BIGINT PK + CHAR(26) ULID), AM-23 (utf8mb4_unicode_ci),
 * AM-38 (business_id leading in EVERY tenant UK), and AM-39 (offline device operator verifiers).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('saas_plans', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('plan_id');
            $table->string('plan_code', 60)->unique();
            $table->string('display_name', 120);
            $table->string('billing_mode', 30)->default('hybrid_free_paid');
            $table->json('entitlements_json');
            $table->json('quotas_json');
            $table->decimal('monthly_price_amount', 18, 4)->default(0);
            $table->char('currency_code', 3)->default('PKR');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('businesses', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('business_id');
            $table->char('ulid', 26)->unique();
            $table->string('legal_name', 200);
            $table->string('trade_name', 200);
            $table->string('slug', 100)->unique();
            $table->string('industry_preset', 60)->default('auto_parts');
            $table->char('default_currency', 3)->default('PKR');
            $table->string('default_locale', 20)->default('en');
            $table->string('display_mode', 30)->default('en_ur_bilingual');
            $table->string('db_connection_name', 80)->default('shared_primary');
            $table->foreignId('plan_id')->nullable()->constrained('saas_plans', 'plan_id');
            $table->json('fiscal_ids_json')->nullable();
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('version')->default(1);
            $table->unsignedBigInteger('writer_epoch')->default(1);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('branches', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('branch_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('ulid', 26);
            $table->string('code', 40);
            $table->string('name', 160);
            $table->string('kind', 40)->default('shop_and_warehouse');
            $table->string('timezone', 60)->default('Asia/Karachi');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('version')->default(1);
            $table->unsignedBigInteger('writer_epoch')->default(1);
            $table->timestamps();
            $table->softDeletes();

            $table->unique(['business_id', 'ulid'], 'uk_branches_biz_ulid');
            $table->unique(['business_id', 'code'], 'uk_branches_biz_code');
        });

        Schema::create('users', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('user_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('ulid', 26);
            $table->string('full_name', 160);
            $table->string('identifier', 160);
            $table->string('phone', 40)->nullable();
            $table->string('password_hash', 255);
            $table->string('preferred_locale', 20)->default('en');
            $table->boolean('is_active')->default(true);
            $table->boolean('mfa_enabled')->default(false);
            $table->unsignedInteger('version')->default(1);
            $table->timestamps();
            $table->softDeletes();

            $table->unique(['business_id', 'ulid'], 'uk_users_biz_ulid');
            $table->unique(['business_id', 'identifier'], 'uk_users_biz_identifier');
        });

        Schema::create('roles', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('role_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('ulid', 26);
            $table->string('role_code', 60);
            $table->string('display_name', 120);
            $table->json('access_policy_json');
            $table->json('hidden_fields_json');
            $table->boolean('is_system')->default(false);
            $table->timestamps();

            $table->unique(['business_id', 'ulid'], 'uk_roles_biz_ulid');
            $table->unique(['business_id', 'role_code'], 'uk_roles_biz_code');
        });

        Schema::create('devices', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('device_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->foreignId('branch_id')->constrained('branches', 'branch_id');
            $table->char('ulid', 26);
            $table->string('device_code', 80);
            $table->string('platform', 40);
            $table->string('hardware_tier', 10)->default('T0');
            $table->unsignedInteger('max_offline_days')->default(7);
            $table->unsignedBigInteger('writer_epoch')->default(1);
            $table->timestamp('revoked_at')->nullable();
            $table->timestamps();

            $table->unique(['business_id', 'ulid'], 'uk_devices_biz_ulid');
            $table->unique(['business_id', 'device_code'], 'uk_devices_biz_code');
        });

        Schema::create('device_operator_verifiers', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('verifier_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->foreignId('device_id')->constrained('devices', 'device_id');
            $table->foreignId('user_id')->constrained('users', 'user_id');
            $table->string('pin_verifier_hash', 255);
            $table->timestamp('expires_at');
            $table->timestamp('created_at')->useCurrent();

            $table->unique(['business_id', 'device_id', 'user_id'], 'uk_dev_op_verifier');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('device_operator_verifiers');
        Schema::dropIfExists('devices');
        Schema::dropIfExists('roles');
        Schema::dropIfExists('users');
        Schema::dropIfExists('branches');
        Schema::dropIfExists('businesses');
        Schema::dropIfExists('saas_plans');
    }
};
