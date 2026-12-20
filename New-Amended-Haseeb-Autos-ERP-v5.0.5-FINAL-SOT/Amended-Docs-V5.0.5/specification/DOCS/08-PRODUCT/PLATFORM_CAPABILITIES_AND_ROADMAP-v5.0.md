# Haseeb Autos ERP — Master Platform Capabilities & Release Roadmap (`v5.0-FINAL-SOT`)

> **Version:** `5.0.0-FINAL-SOT` · **Date:** December 18, 2026 · **Status:** Owner Ratified

---

## 1. Platform Capability Summary (22 Super-Domains / 356+ Itemized Capabilities)

| Horizon | Release Phases | Capabilities Delivered | Commercial Readiness |
| :--- | :--- | :--- | :--- |
| **Horizon 1 — Core Engine & Trading Spine** | **Phase P0 – P3** (Weeks 1–10) | Immutable 15-Module Laravel 13 Core (`AM-04/20`), `SaaS-Control`, 3-Portal Auth + Super Ghost + `SCR-API-MCP-KEYS`, OpenAPI 3.1, 4-Mode Trilingual RTL, Clean UX Engine (Right-Click, Settings Gear Auto-Save, Dexie Auto-Draft, 4 Shells × Skins), Catalogue (422+ SKUs + Fitment + 8-Step Pricing), Unified 5-Location Inventory, Offline-First Counter POS (`WEB-POS`, Shop Open Gate `423`), Isolated `#CD` Demand -> Bulk `#PO` -> 8-Stage Physical `#GRN` | **Production Live for Haseeb Autos HQ & Branches** |
| **Horizon 2 — Field Distribution, Accounting, Tax & Omnichannel** | **Phase P4 – P6** (Weeks 11–19) | Mobile Apps (`APP-WMS`, `APP-FIELD` 14-Step Van Custody & 10-Step EOD Settlement, `APP-DELIVERY` POD), 4-Level COA & Double-Entry Accounting (`AM-41` COGS + `AM-42` Hamilton Rounding), PDC Bounce Reversal, Pakistan Tax Pack (FBR PRAL DI v1.12 Sandbox/Live + Sec 6A + PRA/KPRA/SRB), 12-Output Visual Studios, Public Storefront (`haseebautos.com`, Hybrid Modes A–D), `PORTAL-CUSTOMER`, `APP-CHAT` (Laravel Reverb + Metered WhatsApp + Amber Internal Notes), Promotions/Loyalty/Referral Cards, Daraz/Shopify/Meta/OLX/eBay (`channel_intake_queue`) | **Full Omnichannel Wholesale, Retail & Van Operations** |
| **Horizon 3 — AI Powerhouse, Dual-Role MCP, Voice/OCR & Commercial SaaS** | **Phase P7 – P9** (Weeks 20–30) | Hybrid RAG v2.0 (MariaDB 11.8 Native `VECTOR` + BM25 RRF + Pre-Retrieval RBAC), Dual-Role Stateless MCP `2026-07-28` (`laravel/mcp`, OAuth 2.1, SHA-256 Pinning, `ui://` MCP Apps, Offline `stdio`), Real-Time Voice (LiveKit WebRTC UDP `<=500ms`, `Silero VAD v6.2.3`, BVC, Hardware AEC, Urdu/Shahmukhi Punjabi Models, Shop LAN PC Offloading), 3-Tier Auto-OCR -> Auto-Fill Form Popup, Commercial 3-in-1 `APP-AGENT-STUDIO` SaaS (`agents.haseebautos.com`) + `<HbcWebchat>` Agentic Commerce, Vendor Commerce Ecosystem (`PORTAL-VENDOR`, 8 Fulfilment Models), `EXT-PRICE` Extension, Capacitor 8 Android/iOS + Tauri 2 Desktop, 9-Step Multi-DB Migration Studio & Polyglot NestJS/.NET Gateway | **Multi-Tenant Commercial ERP + Standalone AI Agent Studio SaaS** |

---

## 2. Core vs. Country Pack vs. Industry Pack vs. Optional Plugins

* **Core Engine (Always Included):** Tenancy, `SaaS-Control`, 3-Portal Security & Super Ghost, RBAC/Masking, Settings, Auto-Numbering, Localization, Audit, Outbox, Offline Sync, Catalogue, Unified Inventory, POS, Purchasing/GRN, Sales, Customers/Khata, Field Vans, Delivery, 4-Level Accounting, Reports/Studios, Messenger, Hybrid RAG, Stateless MCP, Voice/OCR, UX Engine.
* **Pakistan Country Pack (`plugins/pack-pakistan-fbr-tax/`):** FBR PRAL DI v1.12, Sec 6A ATL/Non-ATL, 11th Schedule, PRA/KPRA/SRB, Cash vs Card differential tax, RAAST/JazzCash/EasyPaisa adapters.
* **Haseeb Autos Industry Pack (`plugins/pack-haseeb-autos-oem/`):** Automotive OEM Cross-References, Vehicle Fitment Matrix, My Garage, Mechanic Referral Cards, Workshop Job Cards.
* **Standalone / Commercial Plugins (`plugins/`):** `plugin-agent-studio` (Standalone + Commercial SaaS), `plugin-daraz-connector`, `plugin-google-continuity-fallback` (`D-33`).
