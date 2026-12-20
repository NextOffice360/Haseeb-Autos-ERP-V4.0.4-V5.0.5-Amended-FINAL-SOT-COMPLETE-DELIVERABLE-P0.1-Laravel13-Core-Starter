<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

final class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $now = now('UTC');

        $planId = DB::table('saas_plans')->insertGetId([
            'plan_code' => 'self_hosted_full',
            'display_name' => 'Self-Hosted Full Enterprise',
            'billing_mode' => 'hybrid_free_paid',
            'entitlements_json' => json_encode(['*']),
            'quotas_json' => json_encode(['max_branches' => 999, 'max_users' => 999]),
            'monthly_price_amount' => '0.0000',
            'currency_code' => (string) config('erp.default_currency', 'PKR'),
            'is_active' => true,
            'created_at' => $now,
            'updated_at' => $now,
        ], 'plan_id');

        $businessId = DB::table('businesses')->insertGetId([
            'ulid' => (string) Str::ulid(),
            'legal_name' => 'Haseeb Autos Trading',
            'trade_name' => 'Haseeb Autos',
            'slug' => 'haseeb-autos',
            'industry_preset' => 'auto_parts',
            'default_currency' => (string) config('erp.default_currency', 'PKR'),
            'default_locale' => (string) config('erp.default_locale', 'en'),
            'display_mode' => (string) config('erp.default_display_mode', 'en_ur_bilingual'),
            'db_connection_name' => 'shared_primary',
            'plan_id' => $planId,
            'is_active' => true,
            'created_at' => $now,
            'updated_at' => $now,
        ], 'business_id');

        foreach ([['MC', 'Mian Channun HQ'], ['MLT', 'Multan Branch']] as [$code, $name]) {
            DB::table('branches')->insert([
                'business_id' => $businessId,
                'ulid' => (string) Str::ulid(),
                'code' => $code,
                'name' => $name,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        DB::table('roles')->insert([
            [
                'business_id' => $businessId,
                'ulid' => (string) Str::ulid(),
                'role_code' => 'owner',
                'display_name' => 'Owner',
                'access_policy_json' => json_encode(['allow' => ['*'], 'deny' => []]),
                'hidden_fields_json' => json_encode([]),
                'is_system' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'business_id' => $businessId,
                'ulid' => (string) Str::ulid(),
                'role_code' => 'cashier',
                'display_name' => 'Cashier',
                'access_policy_json' => json_encode(['allow' => ['pos.*', 'catalogue.read', 'customers.read'], 'deny' => ['finance.cost.read']]),
                'hidden_fields_json' => json_encode(['cost_amount', 'profit_margin', 'wac_unit_cost_amount', 'bank_iban']),
                'is_system' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ]);

        DB::table('users')->insert([
            'business_id' => $businessId,
            'ulid' => (string) Str::ulid(),
            'full_name' => 'Business Owner',
            'identifier' => 'owner@haseebautos.com',
            'role_code' => 'owner',
            'password_hash' => Hash::make('ChangeMeImmediately!2026'),
            'preferred_locale' => 'en',
            'is_active' => true,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // Seed Data-Driven MCP Tool Catalog (R-8 / B-2 Fix — zero hardcoded arrays!)
        foreach ([
            ['inventory.search_parts', 'inventory', 'TIER_1_READ', 'Hybrid RAG spare-part search with 3-state stock (D-93 masked).'],
            ['inventory.check_fitment', 'catalogue', 'TIER_1_READ', 'Verify vehicle fitment and interchangeable OEM substitutes.'],
            ['sales.get_customer_360', 'customers', 'TIER_1_READ', 'Inspect customer Khata balance, open demands and recent invoices.'],
            ['commerce.recommend_and_prepare_order', 'growth', 'TIER_2_DRAFT_CONFIRM', 'Prepare interactive order confirmation card (human verify required).'],
            ['ocr.stage_extracted_document', 'ai', 'TIER_2_DRAFT_CONFIRM', 'Stage OCR invoice fields into Auto-Fill Verification Popup.'],
        ] as [$tName, $dom, $tier, $desc]) {
            DB::table('mcp_tool_catalog')->insert([
                'business_id' => 0,
                'tool_name' => $tName,
                'domain' => $dom,
                'security_tier' => $tier,
                'description' => $desc,
                'is_enabled' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        foreach ([['en', 'English', 'ltr'], ['ur', 'اردو', 'rtl'], ['ur-Latn', 'Roman Urdu', 'ltr'], ['pnb', 'پنجابی', 'rtl']] as [$c, $n, $dir]) {
            DB::table('locales')->insert([
                'code' => $c, 'display_name' => $n, 'direction' => $dir,
                'is_active' => true, 'created_at' => $now, 'updated_at' => $now,
            ]);
        }

        foreach ([
            ['pos.cart.complete_sale', 'pos', 'Complete Sale', 'فروخت مکمل کریں', 'Sale Mukammal Karein'],
            ['pos.errors.shift_closed', 'pos', 'Shift is closed. Open a cash session first.', 'شفٹ بند ہے۔ پہلے کیش سیشن کھولیں۔', 'Shift band hai. Pehlay cash session kholein.'],
            ['ocr.verify.confirm_button', 'ocr', 'Verify & Save', 'تصدیق کریں اور محفوظ کریں', 'Tasdeeq Karein aur Save Karein'],
        ] as [$kName, $ns, $en, $ur, $rom]) {
            $kId = DB::table('translation_keys')->insertGetId([
                'key_name' => $kName, 'namespace' => $ns, 'default_en' => $en,
                'created_at' => $now, 'updated_at' => $now,
            ], 'key_id');
            foreach ([['en', $en], ['ur', $ur], ['ur-Latn', $rom]] as [$lc, $txt]) {
                DB::table('translation_values')->insert([
                    'business_id' => 0, 'key_id' => $kId, 'locale_code' => $lc,
                    'translated_text' => $txt, 'release_version' => 1,
                    'created_at' => $now, 'updated_at' => $now,
                ]);
            }
        }

        foreach ([
            ['sales_invoice', 'INV', 'AUTO_ONLY'],
            ['purchase_order', 'PO', 'AUTO_WITH_MANUAL_OVERRIDE'],
            ['goods_receipt', 'GRN', 'AUTO_ONLY'],
            ['customer_demand', 'CD', 'AUTO_ONLY'],
            ['sales_order', 'SO', 'AUTO_ONLY'],
        ] as [$ent, $pref, $mode]) {
            DB::table('numbering_sequences')->insert([
                'business_id' => $businessId,
                'entity_type' => $ent,
                'prefix' => $pref,
                'pattern' => (string) config('erp.default_numbering_pattern', '{PREFIX}-{BRANCH}-{FY}-{SEQ:5}'),
                'entry_mode' => $mode,
                'reset_policy' => 'YEARLY',
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }
}
