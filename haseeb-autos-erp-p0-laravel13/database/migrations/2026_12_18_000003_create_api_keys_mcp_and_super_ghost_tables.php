<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('api_clients', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('client_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('ulid', 26);
            $table->string('name', 140);
            $table->string('client_type', 40);
            $table->string('key_prefix', 20);
            $table->char('key_hash_sha256', 64);
            $table->json('scopes_json');
            $table->json('mcp_tool_whitelist')->nullable();
            $table->json('ip_allowlist_json')->nullable();
            $table->unsignedInteger('rate_limit_per_min')->default(120);
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('revoked_at')->nullable();
            $table->unsignedBigInteger('created_by');
            $table->timestamps();

            $table->unique(['business_id', 'ulid'], 'uk_api_clients_biz_ulid');
            $table->unique(['business_id', 'key_hash_sha256'], 'uk_api_clients_biz_hash');
        });

        // R-8 / B-2 Fix: Data-driven owner-configurable MCP Tool Catalog (zero hardcoded arrays!)
        Schema::create('mcp_tool_catalog', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('catalog_id');
            $table->unsignedBigInteger('business_id')->default(0); // 0 = platform default
            $table->string('tool_name', 140);
            $table->string('domain', 60);
            $table->string('security_tier', 40);
            $table->string('description', 500);
            $table->boolean('is_enabled')->default(true);
            $table->timestamps();

            $table->unique(['business_id', 'tool_name'], 'uk_mcp_catalog_biz_tool');
        });

        Schema::create('mcp_servers_external', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('ext_server_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('ulid', 26);
            $table->string('display_name', 140);
            $table->string('endpoint_url', 500);
            $table->string('transport_type', 30)->default('streamable_http');
            $table->string('trust_domain', 40)->default('external_isolated');
            $table->string('status', 30)->default('ACTIVE');
            $table->timestamps();

            $table->unique(['business_id', 'ulid'], 'uk_mcp_ext_biz_ulid');
        });

        Schema::create('mcp_tool_hash_pins', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('pin_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->foreignId('ext_server_id')->constrained('mcp_servers_external', 'ext_server_id');
            $table->string('tool_name', 140);
            $table->char('canonical_sha256', 64);
            $table->json('approved_schema_json');
            $table->unsignedBigInteger('approved_by');
            $table->timestamp('approved_at')->useCurrent();
            $table->timestamp('quarantined_at')->nullable();

            $table->unique(['business_id', 'ext_server_id', 'tool_name'], 'uk_mcp_pin_biz_srv_tool');
        });

        Schema::create('mcp_invocation_audits', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('invocation_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('request_ulid', 26);
            $table->string('caller_type', 30);
            $table->unsignedBigInteger('caller_id')->nullable();
            $table->string('server_slug', 80);
            $table->string('tool_name', 140);
            $table->char('args_sha256', 64);
            $table->string('result_status', 30);
            $table->unsignedInteger('latency_ms')->default(0);
            $table->decimal('estimated_cost_amount', 18, 4)->default(0);
            $table->timestamp('occurred_at')->useCurrent();

            $table->index(['business_id', 'tool_name', 'occurred_at'], 'idx_mcp_audit_biz_tool');
        });

        Schema::create('ghost_principals', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('ghost_id');
            $table->char('ulid', 26)->unique();
            $table->string('display_name', 120);
            $table->json('webauthn_cred_json');
            $table->char('mtls_cert_sha256', 64);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('ghost_delegations', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('delegation_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->unsignedBigInteger('target_user_id');
            $table->json('granted_scopes_json');
            $table->unsignedBigInteger('granted_by_ghost_id');
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('revoked_at')->nullable();
            $table->timestamps();

            $table->index(['business_id', 'target_user_id'], 'idx_ghost_del_biz_user');
        });

        Schema::create('ghost_kill_switches', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('switch_id');
            $table->string('switch_key', 80);
            $table->unsignedBigInteger('target_business_id')->default(0);
            $table->boolean('is_tripped')->default(false);
            $table->text('reason_text')->nullable();
            $table->timestamps();

            $table->unique(['switch_key', 'target_business_id'], 'uk_ghost_switch_key');
        });

        Schema::create('ghost_audit_worm', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('worm_id');
            $table->char('event_ulid', 26)->unique();
            $table->unsignedBigInteger('ghost_id');
            $table->string('action_type', 80);
            $table->unsignedBigInteger('target_business_id')->nullable();
            $table->text('reason_text');
            $table->json('payload_json');
            $table->char('prev_hash_sha256', 64);
            $table->char('record_hash_sha256', 64);
            $table->timestamp('occurred_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ghost_audit_worm');
        Schema::dropIfExists('ghost_kill_switches');
        Schema::dropIfExists('ghost_delegations');
        Schema::dropIfExists('ghost_principals');
        Schema::dropIfExists('mcp_invocation_audits');
        Schema::dropIfExists('mcp_tool_hash_pins');
        Schema::dropIfExists('mcp_servers_external');
        Schema::dropIfExists('mcp_tool_catalog');
        Schema::dropIfExists('api_clients');
    }
};
