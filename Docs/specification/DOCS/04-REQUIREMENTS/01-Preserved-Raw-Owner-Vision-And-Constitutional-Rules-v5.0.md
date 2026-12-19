# 01 — Preserved Raw Owner Vision & Constitutional Product Laws

This file preserves the Business Owner's unedited architectural, operational, commercial, and UX vision collected across all RAW logs (`RAW-01..RAW-27`), reverse-engineering audits (Candela ERP, MintPOS, InstaMsgs, myPOS, POS Pro, Bagisto, Botpress, FluidVoice, Local-Voice-AI), and December 2026 MCP/RAG/Voice sessions so zero intent is ever diluted during engineering.

---

## 1. Core Business & Platform Identity
1. **Single Modular Business OS:** One platform powering Haseeb Autos (auto spare parts wholesale, retail counter, workshop, field supply vans, multi-branch warehouses, public e-commerce at `https://haseebautos.com`, and multi-vendor marketplace) — AND transformable via presets into a general store, pharmacy, electronics shop, or multi-tenant SaaS without writing code.
2. **Preserve + Enhance Law (Zero Destruction):** Never silently delete existing capabilities, fields, workflows, or historical logs. Improvements are additive, versioned, previewable, and rollbackable.
3. **Owner Freedom & Configurable Everything:** Anything the owner changes — theme, language, terminology, numbering pattern, pricing ladder, tax jurisdiction, approval thresholds, AI provider, database adapter, plugin activation, or menu layout — MUST be **governed data/configuration**, never hardcoded code.
4. **Core Engine Strength & Polyglot Portability:** Build a bulletproof Layer 1 Core Engine on Laravel 13.x + MariaDB 11.8 LTS today while enforcing strict OpenAPI 3.1.0 contracts, portable ANSI SQL, stateless RS256 JWT/OAuth 2.1, pure-JSON RBAC, and ready boilerplates for Node.js/NestJS and ASP.NET Core so future stack migrations or hybrid polyglot services never require rewriting frontends or business contracts.
5. **Plugin & Theme Separation:** New features attach as installable plugins (`plugin.json` manifest + scoped API key + declarative UI slots + non-destructive lifecycle). External developers can build and ship Themes (`theme.json` + CSS tokens only) that install directly into the ERP with zero core modifications.

---

## 2. Operational Excellence Laws (Real Pakistani Market Grounding)
1. **Offline-First Core Operations:** Internet outages and load-shedding MUST NEVER stop POS billing, warehouse scanning, field van order capture, or delivery POD. Everything commits locally via Dexie 4 / SQLite and reconciles cleanly once online.
2. **Mandatory Shop Open/Close Gate (`HTTP 423`):** Zero counter sales or POS checkout may occur unless the branch/cash shift is explicitly opened, with full denomination closing and deleted cart-line audit.
3. **One Inventory Engine & One Accounting Engine:** Warehouses, retail counters, mobile supply vans, packing bays, and quarantine zones all share ONE inventory ledger and ONE double-entry accounting engine.
4. **Four Strictly Isolated Order Categories:** Customer Demands (`#CD`), Purchase Orders (`#PO`), Sales Orders (`#SO`), and Marketplace Orders (`#MP`) never bleed into each other; an out-of-stock marketplace order NEVER auto-creates a supplier PO silently.
5. **Real-World Auto-Parts Depth (Candela + Field Reality):** Multi-barcode & UoM pack conversion (Piece/Set/Box/Carton), Vehicle Fitment & Interchangeable Alternate Parts, Last-Sold-Price memory per customer, Hold/Park Bill (`F6`), Advance/Bayana tokens, Post-Dated Cheques (PDC) with bounce reversal, Warranty/Serial tracking, Mechanic Referral Cards with commission clawback on return, and honest flagging of the 133 `WS > RT` real CSV anomalies in an Owner Decision Queue.

---

## 3. Advanced AI, MCP, Hybrid RAG, Voice & Commercial SaaS Vision
1. **Dual-Role Bulletproof MCP:** ERP acts as both a **Stateless Streamable HTTP MCP Server** (exposing governed ERP tools/resources/interactive MCP Apps `ui://`) AND a secure **MCP Client** (connecting to external MCP servers with SHA-256 canonical schema hash pinning, OAuth 2.1 RFC 9700 + OAuth 2.0 RFC 9728/8707, and offline POS `stdio`-only bridge).
2. **Enterprise Hybrid RAG v2.0:** Zero-hallucination retrieval over MariaDB 11.8 Native `VECTOR(N)` HNSW + BM25 Keyword + RRF + Pre-Retrieval Tenant/RBAC isolation + Cross-Encoder Reranking + Mandatory Citations + 80% Context Window Cap.
3. **Dedicated Commercializable Visual Node-Based AI Agent Studio (`APP-AGENT-STUDIO`):** Runs both embedded inside ERP AND as a standalone plugin / commercial SaaS where public subscribers build custom multi-agent workflows (Visual Canvas + Conversational "Build & Fix with AI" builder).
4. **Agentic Commerce:** AI agents & chatbots recommend products with live 3-state stock/fitment/pricing inside interactive chat cards and allow users to confirm and place orders directly from chat into the ERP.
5. **Voice Translation, Dictation & Auto-OCR -> Auto-Fill Form Popup -> Human Verify:** Native Pakistani Urdu, Shahmukhi Punjabi, Roman Urdu, and English dictation/translation + self-owned invoice OCR MUST render an in-chat preview AND auto-fill a popup form for explicit human verification before saving — **ZERO silent ghost actions**.
6. **Online-First AI + Hardware Auto-Detect Model Advisor:** Instant launch online with zero forced downloads, paired with <50ms hardware probing + live micro-benchmarking to suggest commercial-safe downloadable local model packs (`Qwen3.5`, `Qwen3-ASR`, `Omnilingual ASR`, `Silero VAD v6.2.3`) + Shop LAN PC offloading for low-end phones.

---

## 4. Security & Dual-Admin Governance Vision
1. **3-Portal Separation:** (1) User / Staff / Customer / Vendor Panels, (2) Delegated Regular Admin Panel, and (3) Owner-Only **"Super Ghost"** Control Plane.
2. **Super Ghost Stealth + Zero-Trust:** Zero footprint in standard frontend bundles, indistinguishable `404 Not Found` masking for all unauthorized traffic, FIDO2 Hardware Passkey + mTLS/Zero-Trust VPN authentication, full platform customization, and granular delegation to Regular Admins.
3. **Admin API Key & MCP Token Center:** Owner/Authorized Admin generates scoped API Keys and OAuth 2.1 tokens with exact tool whitelists, rate limits, instant revocation, and plug-and-play MCP client configs so external apps only connect when explicitly allowed.

---

## 5. Clean, Feature-Rich, Zero-Stress UX Constitution
1. **Clutter-Free Yet 100% Feature-Full:** Never scatter dozens of settings and buttons across operational screens. Group secondary settings behind clean **Settings Gear (`⚙`) / Icon Overlays & Popups (Google / ChatGPT modal pattern)** with instant **Auto-Save**.
2. **Universal Right-Click Support (Opt-In Governed):** Every table row, card, block, tab, and workspace panel supports rich **Right-Click Context Menus** (plus touch long-press and `⋮` hover button for mobile/accessibility), configurable via opt-in user/admin preferences.
3. **Zero Data Loss & Background Process Continuity:** Switching screens, opening drawers, or navigating tabs NEVER wipes active form drafts, search filters, table selections, or scroll position. Background uploads, OCR jobs, bulk imports, and sync queues continue running seamlessly while the user works elsewhere and restore state on return.
4. **Inline Editing & Micro-Interactions:** Fast inline cell/row editing where permitted, inline row actions, click-to-copy IDs/SKUs/phones, actionable contact popovers (Call/WhatsApp/SMS), explainable disabled buttons, consequence-preview confirmations, and advanced TanStack DataGrids.
5. **Mobile-Native & Desktop-Native Excellence:** True mobile-first ergonomics (bottom bars, swipe sheets, touch targets >=44px, zero horizontal overflow) paired with high-density desktop multi-tab/split-view shells so neither beginners nor power operators ever feel confused or overwhelmed.


---

## 6. Verbatim Final Ratification & Zero-Truncation Directive (December 18, 2026)
> *"tum nay vad miss kiya hay https://www.youtube.com/watch?v=SPB2T-eLrOg*
> *and while writing the documentations do not write short version or summarued, i want detailed, brief long documentations without truncating context,content ,texts etc etc as we have lagacy prds3.3xxx*
> *reverify and cross check all files, refferences, online search official links,guides and write final versions keep in your rules also and raw input file*
> *no all approved and add missing and gaps fill them and provide me final version fully updated merged, and do not hardcoded anything, as you know owner freedom, customizatation ,configuration freedom without rewriting code , zero rewrite, and no developer dependency all the time"*

**Binding Consequence:** All 37 Master Decisions (`L-01..L-08`, `C-01..C-05`, `R-1..R-15`, `E-01..E-09`) are ratified as **`v5.0-FINAL-SOT`**, and every module, field, rule, threshold, UI layout, voice pipeline parameter, RAG weight, MCP scope, and database adapter is governed strictly by the **Configuration-Over-Hardcoding Principle**.
