# ARTIFACT 04 — Software Architecture Document (SAD)

> Haseeb Autos ERP v3.3.5-SOT Unified Implementation-Ready Specification Package · **Status: Proposed — pending Owner ratification** · 2026-12-11

| Field | Value |
| --- | --- |
| Artifact | 04 of 08 |
| Source | RAW-28 — verbatim slice (100% preserved, zero removal) |
| Aligned against | v3.2-SOT PRDs 01–04 · Stage-4 Freeze v1.1.0 (FRZ-01…31) · ADR_INDEX v9.0.0 (ADR-001…025) · Stage-5 PRD supplements 05–08 |
| Corrections | listed below; detail in `00-ALIGNMENT-AND-RECONCILIATION-REGISTER.md`. Body text below is RAW-28 verbatim. |

**Alignment corrections applied to this artifact (RAW-28 → Stage-5 canonical):**
- Two empty "3. SVG Specification" sections in RAW-28 are FILLED in this file (marked ✚ Expansion).
- Milestone-0 pins: "Tauri 2.12" → 2.13.0; "Capacitor 8.6" → 8.x review pin 8.6.2 (FRZ-08).
- Diagram Mermaid uses graph TD/LR only (Draw.io-compatible) as required.

---

ARTIFACT 04: SOFTWARE ARCHITECTURE DOCUMENT (SAD)
4.1 All 19 Required Architectural Views Summary
C4 Context: Actors (Owner, Manager, Cashier, Accountant, Field Salesman, Storekeeper, Driver, Support Agent, Supplier, Wholesale Dealer, Retail Customer, Mechanic) interacting via Web/PWA/Mobile/Desktop/Extension with Haseeb Autos ERP and external systems (FBR/PRA/KPRA/SRB, Daraz/Shopify/WooCommerce/Amazon/PakWheels/OLX, Meta WhatsApp/IG, JazzCash/EasyPaisa/Raast, Google Maps/OSM, Cloud Storage/Sheets, Optional Cloud LLMs).

C4 Container: Layer 3 Decoupled Headless Frontends (WEB-ERP, WEB-POS, WEB-STORE, APP-WMS, APP-FIELD, APP-DELIVERY, PORTAL-VENDOR, PORTAL-CUSTOMER, APP-MSG, EXT-PRICE) → API Gateway (Nginx/Caddy/Traefik) → Layer 1+2 Laravel 13.x 15-Module Modular Monolith + Queue Workers + Reverb/SSE + Hybrid OCR + Local Ollama → Multi-DB Persistence (MariaDB 10.11 Primary + Adapter-Supported MySQL/PG/SQL Server/MongoDB) + Redis/Meilisearch.

C4 Component (6-Layer Clean Modular Monolith): Presentation/API (Controllers, OpenAPI 3.1.0 DTOs) → Application/Use-Case (Commands, Actions, Policies) → Domain (Pure Entities, Value Objects, Business Rules, Domain Events) → Persistence Contracts (Repository Interfaces) → Infrastructure (Laravel Eloquent/DB Adapters, Queue, Cache, Mail) → Integration (External Ports & Adapters). Future NestJS or ASP.NET Core hosts implement the identical OpenAPI & Domain contracts without rewriting business rules.

C4 Code: Module directory /app/Modules/{Module}/ containing Domain/, Application/Actions/, Application/Services/, Infrastructure/Repositories/, Infrastructure/Http/Controllers/, Events/, Policies/, module.json. Strict Pest/Deptrac CI rule forbids cross-module Model imports.

Microservices / Polyglot Strangler-Fig Architecture: Modular Monolith stays primary to avoid distributed-transaction bloat on low-spec hardware, while Nginx/Traefik + shared RS256 JWT/OIDC + Redis Streams/RabbitMQ allow offloading heavy modules (e.g., /api/v1/ai/*, /api/v1/ocr/* in Node/Python or /api/v1/finance/* in ASP.NET Core) transparently with zero frontend change.

Modular Monolith Architecture: 15 isolated domain modules sharing 1 immutable Layer 1 Core Engine (TenantContext, Auth, PolicyEngine, EventBus, AuditChain, NumberingEngine, PluginRegistry).

Plugin Architecture: Declarative plugin.json manifest + App ID + Scoped hbc_live_* Bearer Token + HMAC-SHA256 Webhooks + should_render UI slots + 4-stage non-destructive lifecycle (install -> disable -> uninstall -> purge_data).

Event Bus Architecture: Transactional Outbox pattern (outbox_events table written inside the same DB transaction as state mutation) → post-commit dispatcher emits 64 typed domain events across 13 families to internal listeners, Reverb/SSE invalidation hints (no PII), and signed external webhooks with exponential backoff + DLQ.

Workflow Engine Architecture: Visual Automation Canvas + Odoo-inspired Prompt-to-JSON Workflow Compiler producing inspectable, deterministic workflow_definitions JSON (zero arbitrary PHP/JS eval), executed by a stateful automation_runs engine with step retries and compensating rollback steps (Medusa v2 pattern).

Notification Architecture: Cheapest-Channel Escalation Ladder (in-app -> WebPush/ntfy -> SMS -> WhatsApp Cloud API -> Email), deduplication window, consent & quiet-hours guard, monthly PKR budget caps, and honest queued/sent/delivered/read telemetry.

Search Architecture: Dual-tier: Offline <50ms Dexie 4 trigram/prefix index on client; Server-side MySQL FULLTEXT (Profile 1 Shared Hosting) or Meilisearch + Laravel Scout (Profile 2 VPS) with Urdu Nastaliq & Roman Urdu phonetic normalizer.

Analytics & BI Architecture: Incremental kpi_rollups_daily materialized tables powering ≤250ms p95 dashboards; OpenRouter-style Top-9 + Others stacked BI visualizations with D-83 accessible table fallback and "✨ Ask This Chart" contextual AI drill-down.

AI Agent Architecture: 4-Step Zero-Cost-First Router (Local Vector -> WebLLM 0.2.85 -> Ollama -> Laravel\Ai Cloud) + 15 Orchestrated Agents inside SCR-AI-CONTROL governed by L0–L4 autonomy, One-Way Intelligence Law, and A2A handoffs.

MCP Architecture: Internal ERP MCP Server exposing RBAC-filtered, read-first and draft-only tools (search_inventory, get_khata_aging, draft_bulk_po, calculate_daraz_margin, inspect_shift_variance) with strict prompt-injection defense and schema validation; zero direct destructive SQL tools.

Mobile Sync Architecture: Dexie 4 (PWA) / SQLite (Capacitor/Tauri) local-first store → Idempotent Outbox (Idempotency-Key + TMP- refs) → Monotonic Cursor Delta Pull (<20KB idle day) → 5 Configurable Conflict Policies + >2% 24h Conflict Kill-Switch + optional Google Sheets failover.

Multi-Tenant Architecture: Day-1 business_id global scope + composite unique/FK keys + tenant-prefixed Redis/Queues (t:{business_id}:) + Hybrid Routing (Shared DB for Free/Starter/Pro; automatic db_connection_name switch to Dedicated DB for Enterprise plans).

Self-Hosted Architecture: Two verified profiles: Profile 1 Shared Hosting (PHP 8.4 + MariaDB 10.11 + DB Queue via cron + DB Cache + FULLTEXT + Conditional Polling/SSE) and Profile 2 Linux VPS (Docker Compose + Caddy + Redis/Horizon + Meilisearch + Reverb + Local Ollama + PaddleOCR).

White-Label Architecture: Tenant-scoped custom domains (SCR-DOMAIN-* with automated DNS/SSL verification), zero-code Theme/Skin token overrides, custom logos/favicons/PWA manifests, custom email/WhatsApp sender identities, and OEM package bundling (SCR-WHITELABEL, SCR-OEM-PACKAGE).

Marketplace Architecture: Two-sided: (a) Internal App Marketplace (plugin.json semver signed bundles, plan-gated installation); (b) External 10-Channel E-Commerce Hub (Daraz, Shopify, WooCommerce, Amazon, eBay, TikTok, PakWheels, OLX, Meta, WEB-STORE) with webhook ingestion + mandatory polling backstop (D-62) and #MP no-auto-PO isolation.

4.2 Three-Way Database Independence & 9-Step Controlled DB Migration
The core strictly separates three independent engines:

Database Abstraction Layer: Repository interfaces + ANSI-portable SQL (no engine-specific ENUMs or business-logic stored procedures) + capability detection (supports_json_index, supports_acid_multi_doc, supports_for_update).

Schema Intelligence & Adaptation Engine: Inspects connected engine/version, discovers tables/columns/indexes/FKs, computes structural diffs, maintains versioned schema metadata, and never mutates schemas destructively without explicit admin approval.

9-Step Controlled DB Migration Studio (SCR-DB-ENGINE): (1) Inspect source schema → (2) Analyze tables/FKs/indexes/types → (3) Map to destination engine types → (4) Generate destination DDL → (5) Stream-migrate data → (6) Validate row counts/checksums/FK integrity → (7) Report engine incompatibilities (e.g., MongoDB replica-set requirement for multi-doc ACID accounting) → (8) Generate rollback snapshot → (9) Require explicit Owner approval before switching active connection (zero silent switches).

4.3 Mandatory Architectural Diagrams (Mermaid + Draw.io XML + SVG)
Diagram 01: C4 System Context & 3-Layer Decoupled Ecosystem Architecture
1. Mermaid Source (Draw.io Compatible)
Mermaid
graph TD;
    Owner[Owner / Manager / Staff]-->L3_ERP[Layer 3: WEB-ERP & WEB-POS];
    FieldStaff[Field Salesman / Storekeeper / Driver]-->L3_MOB[Layer 3: PWA & Capacitor Apps];
    Customers[Wholesale Dealers & Retail Buyers]-->L3_STORE[Layer 3: WEB-STORE & Messenger];
    Suppliers[Suppliers & Vendors]-->L3_VND[Layer 3: PORTAL-VENDOR];
    L3_ERP-->GW[API Gateway: OpenAPI 3.1.0 + RS256 JWT];
    L3_MOB-->GW;
    L3_STORE-->GW;
    L3_VND-->GW;
    GW-->L2_PLG[Layer 2: 15 Modules, Plugins & Packs];
    L2_PLG-->L1_CORE[Layer 1: Immutable Core Engine];
    L1_CORE-->DB[(Multi-DB Adapter: MariaDB / PG / MSSQL / Mongo)];
    L1_CORE-->BUS[Transactional Outbox & Event Bus];
    BUS-->TAX[FBR / PRA / KPRA / SRB Fiscal APIs];
    BUS-->MKT[Daraz / Shopify / Woo / Amazon / PakWheels];
    BUS-->MSG[WhatsApp Cloud / IG / SMS / Email];
    L1_CORE-->AI[4-Step Zero-Cost AI & 3-Tier Hybrid OCR];
2. Draw.io XML
XML
<mxfile host="app.diagrams.net" modified="2026-12-11T10:45:00.000Z" agent="HaseebAutosERP" version="24.0.0">
  <diagram id="c4-context-3layer" name="C4 Context &amp; 3-Layer Architecture">
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1169" pageHeight="827">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n1" value="Layer 3: Headless Clients&#xa;(WEB-ERP, WEB-POS, WEB-STORE, Mobile PWAs, Extension)" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;fontStyle=1;" vertex="1" parent="1">
          <mxGeometry x="160" y="40" width="680" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="API Gateway (Nginx / Caddy / Traefik)&#xa;OpenAPI 3.1.0 | RS256 JWT | Scoped hbc_live_* Tokens | Shop Gate 423" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fff2cc;strokeColor=#d6b656;fontStyle=1;" vertex="1" parent="1">
          <mxGeometry x="220" y="140" width="560" height="55" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Layer 2: 15 Domain Modules &amp; Installable Plugins&#xa;(POS, Inventory, Demand, Purchasing, WMS, Field Vans, Finance, Messenger, AI, Country/Industry Packs)" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#d5e8d4;strokeColor=#82b366;fontStyle=1;" vertex="1" parent="1">
          <mxGeometry x="160" y="235" width="680" height="65" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Layer 1: Immutable Core Engine (6-Layer Clean Modular Monolith)&#xa;Tenant Isolation | AccessPolicyConfig | Event Bus | Audit Chain | Numbering | Schema Intelligence" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f8cecc;strokeColor=#b85450;fontStyle=1;" vertex="1" parent="1">
          <mxGeometry x="160" y="340" width="680" height="65" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Multi-DB Adapters&#xa;(MariaDB / MySQL / PG / MSSQL / Mongo)" style="shape=cylinder3;whiteSpace=wrap;html=1;fillColor=#e1d5e7;strokeColor=#9673a6;" vertex="1" parent="1">
          <mxGeometry x="160" y="455" width="200" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="4-Step Zero-Cost AI &amp; 3-Tier Hybrid OCR&#xa;(Vector / WebLLM / Ollama / Cloud)" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#e1d5e7;strokeColor=#9673a6;" vertex="1" parent="1">
          <mxGeometry x="400" y="465" width="210" height="65" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="External Adapters&#xa;(FBR/PRA, Daraz/Shopify, WhatsApp/IG, Maps)" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f5f5f5;strokeColor=#666666;" vertex="1" parent="1">
          <mxGeometry x="640" y="465" width="200" height="65" as="geometry"/>
        </mxCell>
        <mxCell id="e1" edge="1" parent="1" source="n1" target="n2"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="e2" edge="1" parent="1" source="n2" target="n3"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="e3" edge="1" parent="1" source="n3" target="n4"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="e4" edge="1" parent="1" source="n4" target="n5"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="e5" edge="1" parent="1" source="n4" target="n6"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="e6" edge="1" parent="1" source="n4" target="n7"><mxGeometry relative="1" as="geometry"/></mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
3. SVG Specification

✚ **Expansion (Stage-5 fill — was empty in RAW-28).** Diagram 01 SVG definition, mirroring the Draw.io XML above:

- Root: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1169 827" font-family="Helvetica, Arial, sans-serif">`
- Layer `#clients` (fill `#dae8fc`, stroke `#6c8ebf`): rect x=160 y=40 w=680 h=60 rx=10 — "Layer 3: Headless Clients (WEB-ERP, WEB-POS, WEB-STORE, Mobile PWAs, Extension)", bold 14px.
- Layer `#gateway` (fill `#fff2cc`, stroke `#d6b656`): rect x=220 y=140 w=560 h=55 rx=10 — "API Gateway (Nginx/Caddy/Traefik) — OpenAPI 3.1.0 | RS256 JWT | Scoped hbc_live_* Tokens | Shop Gate 423".
- Layer `#modules` (fill `#d5e8d4`, stroke `#82b366`): rect x=160 y=235 w=680 h=65 rx=10 — "Layer 2: 15 Domain Modules & Installable Plugins".
- Layer `#core` (fill `#f8cecc`, stroke `#b85450`): rect x=160 y=340 w=680 h=65 rx=10 — "Layer 1: Immutable Core Engine (6-Layer Clean Modular Monolith)".
- Layer `#persistence` (fill `#e1d5e7`, stroke `#9673a6`): cylinder path x=160 y=455 w=200 h=80 — "Multi-DB Adapters"; rect x=400 y=465 w=210 h=65 — "4-Step Zero-Cost AI & 3-Tier Hybrid OCR"; rect x=640 y=465 w=200 h=65 (fill `#f5f5f5`, stroke `#666`) — "External Adapters".
- Edges: 6 black 1.5px polylines with `marker-end="url(#arrow)"` (defs marker 10×10 triangle) connecting n1→n2→n3→n4→{n5,n6,n7}.
- Text: all labels 12–14px, centered (`text-anchor="middle"`), two lines via `<tspan>`.

Diagram 02: End-to-End 15-Document Operational Lineage & Offline Sync Flow
1. Mermaid Source (Draw.io Compatible)
Mermaid
graph LR;
    CD[#CD Customer Demand]-->PR[#PR Requisition];
    PR-->PO[#PO Bulk Multi-Vendor PO];
    PO-->GE[#GE Gate Entry];
    GE-->GRN[#GRN Physical Tally & WAC];
    GRN-->PUT[#PUT Bin Putaway];
    GRN-->QUAR[QUARANTINE_DAMAGED];
    PUT-->SO[#SO / #INV POS & Storefront];
    PUT-->VAN[#SIV + #GP Van Custody Issue];
    SO-->PKW[#PKW Wave Pick & #PCK QC];
    PKW-->DC[#DC Challan & #POD Delivery];
    VAN-->EOD[#DS Non-Silent Van EOD];
    SO-->FBR[FBR/PRA Fiscal Queue];
    SO-->RMA[#RMA Return & Inspection];
2. Draw.io XML
XML
<mxfile host="app.diagrams.net" modified="2026-12-11T10:45:00.000Z" agent="HaseebAutosERP" version="24.0.0">
  <diagram id="doc-lineage-15" name="15-Document Immutable Lineage">
    <mxGraphModel dx="1200" dy="600" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1400" pageHeight="500">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="d1" value="#CD Demand" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;" vertex="1" parent="1"><mxGeometry x="20" y="140" width="110" height="50" as="geometry"/></mxCell>
        <mxCell id="d2" value="#PR -&gt; #PO" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;" vertex="1" parent="1"><mxGeometry x="160" y="140" width="110" height="50" as="geometry"/></mxCell>
        <mxCell id="d3" value="#GE -&gt; #GRN" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#d5e8d4;strokeColor=#82b366;" vertex="1" parent="1"><mxGeometry x="300" y="140" width="120" height="50" as="geometry"/></mxCell>
        <mxCell id="d4" value="#PUT Bin Putaway" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#d5e8d4;strokeColor=#82b366;" vertex="1" parent="1"><mxGeometry x="450" y="140" width="130" height="50" as="geometry"/></mxCell>
        <mxCell id="d5" value="QUARANTINE" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f8cecc;strokeColor=#b85450;" vertex="1" parent="1"><mxGeometry x="450" y="230" width="130" height="45" as="geometry"/></mxCell>
        <mxCell id="d6" value="#SO / #INV&#xa;(Shop Gate + FBR)" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fff2cc;strokeColor=#d6b656;" vertex="1" parent="1"><mxGeometry x="620" y="80" width="140" height="55" as="geometry"/></mxCell>
        <mxCell id="d7" value="#SIV + #GP&#xa;(Van Custody, 0 Rev)" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#e1d5e7;strokeColor=#9673a6;" vertex="1" parent="1"><mxGeometry x="620" y="200" width="140" height="55" as="geometry"/></mxCell>
        <mxCell id="d8" value="#PKW -&gt; #PCK -&gt; #DC -&gt; #POD" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fff2cc;strokeColor=#d6b656;" vertex="1" parent="1"><mxGeometry x="800" y="80" width="190" height="55" as="geometry"/></mxCell>
        <mxCell id="d9" value="#DS Non-Silent Van EOD" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#e1d5e7;strokeColor=#9673a6;" vertex="1" parent="1"><mxGeometry x="800" y="200" width="190" height="55" as="geometry"/></mxCell>
        <mxCell id="d10" value="#RMA Return &amp; Inspection" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f8cecc;strokeColor=#b85450;" vertex="1" parent="1"><mxGeometry x="1030" y="140" width="160" height="50" as="geometry"/></mxCell>
        <mxCell id="l1" edge="1" parent="1" source="d1" target="d2"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l2" edge="1" parent="1" source="d2" target="d3"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l3" edge="1" parent="1" source="d3" target="d4"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l4" edge="1" parent="1" source="d3" target="d5"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l5" edge="1" parent="1" source="d4" target="d6"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l6" edge="1" parent="1" source="d4" target="d7"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l7" edge="1" parent="1" source="d6" target="d8"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l8" edge="1" parent="1" source="d7" target="d9"><mxGeometry relative="1" as="geometry"/></mxCell>
        <mxCell id="l9" edge="1" parent="1" source="d8" target="d10"><mxGeometry relative="1" as="geometry"/></mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
3. SVG Specification

✚ **Expansion (Stage-5 fill — was empty in RAW-28).** Diagram 02 SVG definition, mirroring the Draw.io XML above:

- Root: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 500" font-family="Helvetica, Arial, sans-serif">`
- Demand/purchase chain (fill `#dae8fc`, stroke `#6c8ebf`, rx=10, 12px labels): d1 "#CD Demand" x=20 y=140 w=110 h=50; d2 "#PR → #PO" x=160 y=140 w=110 h=50.
- Receiving chain (fill `#d5e8d4`, stroke `#82b366`): d3 "#GE → #GRN" x=300 y=140 w=120 h=50; d4 "#PUT Bin Putaway" x=450 y=140 w=130 h=50; quarantine (fill `#f8cecc`, stroke `#b85450`): d5 "QUARANTINE" x=450 y=230 w=130 h=45.
- Sales/dispatch chain (fill `#fff2cc`, stroke `#d6b656`): d6 "#SO / #INV (Shop Gate + FBR)" x=620 y=80 w=140 h=55; d8 "#PKW → #PCK → #DC → #POD" x=800 y=80 w=190 h=55.
- Field chain (fill `#e1d5e7`, stroke `#9673a6`): d7 "#SIV + #GP (Van Custody, 0 Rev)" x=620 y=200 w=140 h=55; d9 "#DS Non-Silent Van EOD" x=800 y=200 w=190 h=55.
- Returns (fill `#f8cecc`): d10 "#RMA Return & Inspection" x=1030 y=140 w=160 h=50.
- Edges: 9 black 1.5px polylines with shared arrow marker: d1→d2→d3→{d4,d5}, d4→{d6,d7}, d6→d8, d7→d9, d8→d10.
