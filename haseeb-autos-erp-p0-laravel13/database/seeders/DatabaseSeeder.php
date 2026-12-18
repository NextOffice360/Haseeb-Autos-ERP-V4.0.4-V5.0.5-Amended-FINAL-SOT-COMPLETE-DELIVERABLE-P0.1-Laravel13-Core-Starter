<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * Phase P0.1 Baseline Seeder:
 * - SaaS Plan (Self-Hosted Full Enterprise)
 * - Default Business (business_id = 1: Haseeb Autos HQ) + Mian Channun & Multan Branches
 * - Default Owner & Cashier Roles (with D-93 field masking on Cashier)
 * - Core EN / Urdu / Roman Urdu Localization Keys (Part 16)
 * - Default Document Numbering Patterns (#INV, #PO, #GRN, #CD, #SO)
 */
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
            'currency_code' => 'PKR',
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
            'default_currency' => 'PKR',
            'default_locale' => 'en',
            'display_mode' => 'en_ur_bilingual',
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
            'password_hash' => Hash::make('ChangeMeImmediately!2026'),
            'preferred_locale' => 'en',
            'is_active' => true,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        foreach ([['en', 'English', 'ltr'], ['ur', 'اردو', 'rtl'], ['ur-Latn', 'Roman Urdu', 'ltr']] as [$c, $n, $dir]) {
            DB::table('locales')->insert([
                'code' => $c,
                'display_name' => $n,
                'direction' => $dir,
                'is_active' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        $keys = [
            ['pos.cart.complete_sale', 'pos', 'Complete Sale', 'فروخت مکمل کریں', 'Sale Mukammal Karein'],
            ['pos.errors.shift_closed', 'pos', 'Shift is closed. Open a cash session first.', 'شفٹ بند ہے۔ پہلے کیش سیشن کھولیں۔', 'Shift band hai. Pehlay cash session kholein.'],
            ['ocr.verify.confirm_button', 'ocr', 'Verify & Save', 'تصدیق کریں اور محفوظ کریں', 'Tasdeeq Karein aur Save Karein'],
        ];
        foreach ($keys as [$kName, $ns, $en, $ur, $rom]) {
            $kId = DB::table('translation_keys')->insertGetId([
                'key_name' => $kName,
                'namespace' => $ns,
                'default_en' => $en,
                'created_at' => $now,
                'updated_at' => $now,
            ], 'key_id');
            foreach ([['en', $en], ['ur', $ur], ['ur-Latn', $rom]] as [$lc, $txt]) {
                DB::table('translation_values')->insert([
                    'business_id' => 0,
                    'key_id' => $kId,
                    'locale_code' => $lc,
                    'translated_text' => $txt,
                    'release_version' => 1,
                    'created_at' => $now,
                    'updated_at' => $now,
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
                'pattern' => '{PREFIX}-{BRANCH}-{FY}-{SEQ:5}',
                'entry_mode' => $mode,
                'reset_policy' => 'YEARLY',
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }
}
