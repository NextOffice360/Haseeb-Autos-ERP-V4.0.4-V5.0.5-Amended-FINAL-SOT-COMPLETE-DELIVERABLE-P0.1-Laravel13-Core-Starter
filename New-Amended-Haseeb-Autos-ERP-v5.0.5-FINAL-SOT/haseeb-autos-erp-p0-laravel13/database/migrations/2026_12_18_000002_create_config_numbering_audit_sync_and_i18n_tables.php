<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings_values', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('setting_value_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->string('scope_level', 30)->default('tenant');
            $table->unsignedBigInteger('scope_id')->default(0);
            $table->string('setting_key', 140);
            $table->json('value_json');
            $table->unsignedInteger('version')->default(1);
            $table->timestamps();

            $table->unique(['business_id', 'scope_level', 'scope_id', 'setting_key'], 'uk_settings_biz_scope_key');
        });

        Schema::create('numbering_sequences', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('sequence_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->string('entity_type', 60);
            $table->string('prefix', 20);
            $table->string('pattern', 120)->default('{PREFIX}-{BRANCH}-{FY}-{SEQ:5}');
            $table->string('entry_mode', 40)->default('AUTO_ONLY');
            $table->string('reset_policy', 20)->default('YEARLY');
            $table->timestamps();

            $table->unique(['business_id', 'entity_type'], 'uk_numbering_biz_entity');
        });

        Schema::create('numbering_counters', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('counter_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->string('entity_type', 60);
            $table->string('branch_code', 40);
            $table->string('period_key', 20);
            $table->unsignedBigInteger('current_value')->default(0);
            $table->timestamp('updated_at')->useCurrent();

            $table->unique(['business_id', 'entity_type', 'branch_code', 'period_key'], 'uk_num_counter_scope');
        });

        Schema::create('cash_sessions', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('session_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->foreignId('branch_id')->constrained('branches', 'branch_id');
            $table->char('ulid', 26);
            $table->unsignedBigInteger('opened_by_user_id');
            $table->unsignedBigInteger('closed_by_user_id')->nullable();
            $table->decimal('opening_float_amount', 18, 4)->default(0);
            $table->decimal('closing_counted_amount', 18, 4)->nullable();
            $table->string('state', 20)->default('OPEN');
            $table->timestamp('opened_at')->useCurrent();
            $table->timestamp('closed_at')->nullable();

            $table->unique(['business_id', 'ulid'], 'uk_cash_sessions_biz_ulid');
            $table->index(['business_id', 'branch_id', 'state'], 'idx_cash_sessions_open');
        });

        Schema::create('idempotency_keys', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('idempotency_id');
            $table->char('ulid', 26);
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->string('idempotency_key', 120);
            $table->char('request_hash', 64);
            $table->string('status', 20)->default('in_progress');
            $table->string('issuer_type', 30)->default('session');
            $table->unsignedBigInteger('issuer_id')->nullable();
            $table->string('contract_version', 20)->default('1.0');
            $table->string('client_schema_version', 20)->default('1.0');
            $table->integer('stored_status')->default(0);
            $table->json('stored_response_json');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('expires_at');

            $table->unique(['business_id', 'ulid'], 'uk_idemp_biz_ulid');
            $table->unique(['business_id', 'idempotency_key'], 'uk_idemp_biz_key');
        });

        Schema::create('sync_outbox_quarantine', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('quarantine_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->unsignedBigInteger('device_id');
            $table->unsignedBigInteger('operator_user_id');
            $table->char('client_ulid', 26);
            $table->string('operation_type', 80);
            $table->json('dependency_ulids_json')->nullable();
            $table->string('contract_version', 20)->default('1.0');
            $table->json('payload_json');
            $table->string('failure_code', 60);
            $table->text('failure_detail');
            $table->string('state', 30)->default('PARKED');
            $table->timestamps();

            $table->unique(['business_id', 'client_ulid'], 'uk_quarantine_biz_ulid');
        });

        Schema::create('channel_intake_queue', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('intake_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->string('provider', 40);
            $table->string('topic', 80);
            $table->string('external_event_id', 120);
            $table->char('payload_hash', 64);
            $table->integer('priority_rank')->default(50);
            $table->json('raw_payload_json');
            $table->string('state', 30)->default('QUEUED');
            $table->text('error_message')->nullable();
            $table->timestamp('received_at')->useCurrent();
            $table->timestamp('processed_at')->nullable();

            $table->unique(['business_id', 'provider', 'topic', 'external_event_id', 'payload_hash'], 'uk_channel_intake_dedup');
        });

        // R-6 / H-3 Fix: Truly hash-chained audit_events with chain_seq + prev_hash_sha256
        Schema::create('audit_events', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('audit_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->unsignedBigInteger('chain_seq');
            $table->char('ulid', 26);
            $table->char('request_ulid', 26);
            $table->unsignedBigInteger('actor_user_id')->nullable();
            $table->string('actor_type', 30)->default('user');
            $table->string('action_type', 100);
            $table->string('entity_type', 80);
            $table->char('entity_ulid', 26);
            $table->json('payload_json');
            $table->char('prev_hash_sha256', 64);
            $table->char('record_hash_sha256', 64);
            $table->timestamp('occurred_at')->useCurrent();

            $table->unique(['business_id', 'ulid'], 'uk_audit_biz_ulid');
            $table->unique(['business_id', 'chain_seq'], 'uk_audit_biz_chain_seq');
            $table->index(['business_id', 'entity_type', 'occurred_at'], 'idx_audit_entity_time');
        });

        // R-7 / M-1 Fix: Outbox with retry/backoff/delivery tracking + webhooks + dead_letter_events
        Schema::create('domain_outbox_events', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('outbox_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->unsignedBigInteger('branch_id')->nullable();
            $table->char('ulid', 26);
            $table->string('event_type', 120);
            $table->string('schema_version', 20)->default('1.0');
            $table->char('correlation_ulid', 26);
            $table->unsignedBigInteger('actor_user_id')->nullable();
            $table->json('payload_json');
            $table->string('status', 20)->default('PENDING');
            $table->unsignedInteger('attempts')->default(0);
            $table->unsignedInteger('max_attempts')->default(5);
            $table->timestamp('next_attempt_at')->useCurrent();
            $table->timestamp('delivered_at')->nullable();
            $table->text('last_error')->nullable();
            $table->timestamp('occurred_at')->useCurrent();

            $table->unique(['business_id', 'ulid'], 'uk_outbox_biz_ulid');
            $table->index(['business_id', 'status', 'next_attempt_at'], 'idx_outbox_drain');
        });

        Schema::create('webhook_endpoints', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('endpoint_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('ulid', 26);
            $table->string('name', 120);
            $table->string('target_url', 500);
            $table->string('signing_secret', 128);
            $table->json('events_json');
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique(['business_id', 'ulid'], 'uk_webhooks_biz_ulid');
        });

        Schema::create('dead_letter_events', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('dlq_id');
            $table->foreignId('business_id')->constrained('businesses', 'business_id');
            $table->char('ulid', 26);
            $table->char('source_outbox_ulid', 26);
            $table->string('event_type', 120);
            $table->json('payload_json');
            $table->text('failure_reason');
            $table->unsignedInteger('attempts');
            $table->timestamp('dead_lettered_at')->useCurrent();

            $table->unique(['business_id', 'ulid'], 'uk_dlq_biz_ulid');
        });

        Schema::create('locales', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('locale_id');
            $table->string('code', 20)->unique();
            $table->string('display_name', 80);
            $table->string('direction', 5)->default('ltr');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('translation_keys', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('key_id');
            $table->string('key_name', 180)->unique();
            $table->string('namespace', 60);
            $table->string('default_en', 500);
            $table->timestamps();
        });

        Schema::create('translation_values', function (Blueprint $table): void {
            $table->charset = 'utf8mb4';
            $table->collation = 'utf8mb4_unicode_ci';
            $table->id('value_id');
            $table->unsignedBigInteger('business_id')->default(0);
            $table->foreignId('key_id')->constrained('translation_keys', 'key_id');
            $table->string('locale_code', 20);
            $table->text('translated_text');
            $table->unsignedInteger('release_version')->default(1);
            $table->timestamps();

            $table->unique(['business_id', 'key_id', 'locale_code'], 'uk_trans_biz_key_loc');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('translation_values');
        Schema::dropIfExists('translation_keys');
        Schema::dropIfExists('locales');
        Schema::dropIfExists('dead_letter_events');
        Schema::dropIfExists('webhook_endpoints');
        Schema::dropIfExists('domain_outbox_events');
        Schema::dropIfExists('audit_events');
        Schema::dropIfExists('channel_intake_queue');
        Schema::dropIfExists('sync_outbox_quarantine');
        Schema::dropIfExists('idempotency_keys');
        Schema::dropIfExists('cash_sessions');
        Schema::dropIfExists('numbering_counters');
        Schema::dropIfExists('numbering_sequences');
        Schema::dropIfExists('settings_values');
    }
};
