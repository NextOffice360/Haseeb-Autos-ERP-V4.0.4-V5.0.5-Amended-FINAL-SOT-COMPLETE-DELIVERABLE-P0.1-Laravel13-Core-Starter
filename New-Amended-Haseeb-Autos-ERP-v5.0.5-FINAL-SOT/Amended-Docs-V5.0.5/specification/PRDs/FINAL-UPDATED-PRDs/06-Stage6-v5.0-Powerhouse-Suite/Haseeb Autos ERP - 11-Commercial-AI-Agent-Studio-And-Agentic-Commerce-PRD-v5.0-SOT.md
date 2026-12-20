# Haseeb Autos ERP — Commercial Visual Node-Based AI Agent Studio (`APP-AGENT-STUDIO`) & Agentic Commerce PRD

> **Version:** `5.0.0-FINAL-SOT` · **Stage-6 Supplement 11** · **Status: OWNER RATIFIED (December 18, 2026)**

---

## Document Control

| Field | Value |
| :--- | :--- |
| **Document ID** | `PRD-AST-v5.0-FINAL-SOT` (Supplement 11) |
| **Requirement IDs** | `PRD-AST-001` through `PRD-AST-011`, `PRD-ACOM-001` through `PRD-ACOM-005` |
| **Decisions & Amendments** | `D-120`, `AM-48`, `ADR-027` |
| **Amends / Extends** | `Master PRD §7.18, §7.20`, `Frontend PRD §2, §7.6`, `AI-Agent-Framework.md`, `Plugin-SDK.md` |
| **Reference Architectures Audited** | Botpress Studio, Botpress Viber ("Build & Fix with AI"), Botpress ADK v2 (`Zai`), Botpress Webchat, Botpress Integrations, Botpress Desk, MCP Apps (`SEP-1865`) |
| **Official Reference URLs** | https://docs.botpress.com/ · https://docs.botpress.com/studio/introduction/ · https://docs.botpress.com/adk-v2/get-started/introduction/ · https://docs.botpress.com/webchat/get-started/introduction/ · https://laravel.com/php/docs/ai-sdk |
| **Configuration Law** | Zero hardcoded workflows, agent personas, SaaS pricing plans, quotas, or commerce prompts. Everything is Owner/Subscriber-configurable via Visual Canvas, Conversational Builder, or ADK without rewriting Core Engine code. |

---

## 1. Three-in-One Deployment & Commercial SaaS Model (`PRD-AST-001`)

`APP-AGENT-STUDIO` is engineered as a **decoupled modular powerhouse** that ships simultaneously in **3 deployment postures** from one single codebase:
1. **Embedded ERP Module (`/app/ai/studio` inside `WEB-ERP`):** Runs natively for Haseeb Autos staff/owners with 1-click access to ERP Hybrid RAG v2.0, 15 Specialist Agents, ERP MCP Tools, and `APP-CHAT` HITL Shared Inbox.
2. **Standalone Installable Plugin (`plugins/plugin-agent-studio/plugin.json`):** Can be enabled, configured, disabled, or uninstalled non-destructively inside any tenant or deployed independently via Docker + REST/MCP APIs.
3. **Commercial Public Multi-Tenant SaaS (`https://agents.haseebautos.com`):** External businesses and developers subscribe online (Free / Starter / Pro / Enterprise SaaS plans managed by Module #1 `SaaS-Control`), get isolated `business_id` workspaces, build & host custom AI Agents/Chatbots/Voice Agents, embed `<HbcWebchat>` on their own websites, and optionally connect natively to Haseeb Autos ERP backend (or any external REST API / MCP Server).

---

## 2. Dual-Mode Agent Builder (Zero Developer Dependency)

Adopting the best of **Botpress Studio + Botpress Viber + Botpress ADK v2**:

### 2.1 Mode A — Visual Node-Based Workflow Canvas (DAG / Stateful Engine)
Drag-and-drop canvas supporting full zoom/pan, Right-Click Node Menus, Undo/Redo, Real Dexie Auto-Save, Live Step-by-Step Trace Debugger, and **4 Strict Node Categories**:

| Category | Node Types | Exact Execution Contract |
| :--- | :--- | :--- |
| **1. Trigger Nodes** | `ChatMessageTrigger`, `LiveKitVoiceTrigger`, `WhatsAppInboundTrigger`, `TelegramMessengerTrigger`, `ErpEventTrigger` (any of 74 catalog events e.g. `inventory.level.changed`, `demand.arrived`), `WebhookTrigger` (HMAC verified), `ScheduledCronTrigger`, `OcrDocumentUploadTrigger` | Validates tenant `business_id`, initializes `Workflow`/`Conversation`/`User` scopes, stamps `correlation_ulid`. |
| **2. Intelligence & Tool Nodes** | `HybridRagRetrieverNode` (Pre-Retrieval RBAC + MariaDB 11.8 Vector/BM25 RRF), `McpToolCallerNode` (Internal ERP + SHA-256 Pinned External MCP), `AutonomousAgentNode` (bounded LLM loop with live Thought-Process Inspector), `ModelRouterNode` (4-step Local-First/Cloud router), `VoiceSttTtsTranslateNode` (Urdu/Punjabi/Roman UR/EN), `OcrStructuredExtractNode` (`HbcZai.extract<Schema>()`), `ContextSummarizerNode`, `IntentClassifierNode` | Enforces 80% context cap, `MAX_TOOL_TURNS`, `<untrusted_erp_data>` prompt delimiters, and per-node latency/token logging. |
| **3. Logic & Safety Nodes** | `ConditionalBranchNode` (`IF/ELSE/SWITCH`), `BoundedLoopNode` (mandatory `MAX_ITERATIONS` cap), **`HumanApprovalGateNode`** (pauses execution & routes draft to `SCR-APPROVALS` / `ActionGuardModal`), `SchemaValidatorNode` (Zod 4 / JSON Schema), `RateAndBudgetGuardNode` (`DECIMAL(18,4)` PKR ceiling) | Guarantees zero infinite loops, zero unapproved financial writes, and deterministic compliance. |
| **4. Output & UI Nodes** | **`RenderMcpAppWidgetNode`** (`ui://commerce/product-carousel`, `ui://commerce/order-confirm-card`, `ui://forms/ocr-autofill-verify`), `CreateErpDraftNode` (`#QT/#CD/#PO/#SO`), `SendNotificationNode` (Reverb/WhatsApp/SMS/Email), `WebhookEmitNode`, **`EscalateToHitlDeskNode`** (transfers full transcript + auto-summary + Reference Ticket # to `APP-CHAT`) | Zero silent commits; every commercial/financial write presents preview & confirmation. |

### 2.2 Mode B — Conversational "Build & Fix with AI" Builder (Botpress Viber Pattern)
* Non-technical shop owners or commercial SaaS subscribers type or speak in **Urdu, Roman Urdu, or English** (e.g., *"Meri auto-parts shop ke liye ek sales & support agent banao jo Corolla aur Honda ke brake pads recommend kare, rate bataye, aur agar customer discount ya refund maange to manager ko transfer kare"*).
* The Meta-Builder Agent generates the complete declarative workflow JSON graph, system instructions, Hybrid RAG sources, allowed MCP tools, and HITL escalation rules into a live **Preview Sandbox**.
* During testing, clicking **"Fix with AI"** on any unsatisfactory test reply automatically diagnoses the failing node/prompt/RAG filter and proposes a diffable patch for 1-click approval.

### 2.3 Mode C — Agents-as-Code ADK & `HbcZai` Typed SDK (For Technical Developers)
Developers can author versioned agents in TypeScript or PHP/Laravel with file-based auto-discovery (`workflows/`, `tools/`, `knowledge/`, `evals/`) and hot-reload Dev Console, powered by **`HbcZai` Typed Utilities**:
* `HbcZai.extract<ZodSchema>(input, instructions)` — Guaranteed structured JSON extraction (used by OCR, Voice commands, and Order parsing).
* `HbcZai.classify(input, labels[])` — Deterministic intent & escalation routing.
* `HbcZai.validate(output, rules[])` — Policy & safety guardrail verification before reply.
* `HbcZai.filter(items[], criteria)` — Semantic list filtering.
* `HbcZai.generate(prompt, schema?)` — Budget-capped multilingual generation.

---

## 3. Eight Built-In Platform Sub-Agents & Five Strict Variable Scopes

Every workspace inherits **8 reusable, toggleable platform sub-agents** (zero reinvention):
1. **Summary Agent:** Maintains the 5–10 line rolling conversation summary (enforcing the 80% context cap) and writes concise handoff briefs for HITL human agents.
2. **Personality & Tone Agent:** Applies tenant brand voice (polite Pakistani retail Urdu, formal B2B English, or Roman Urdu) honoring `tenant_glossaries`.
3. **Policy & Safety Agent:** Enforces out-of-scope refusal (politely declines unrelated requests like travel planning), blocks prompt injection attempts, and protects masked fields (`D-93`).
4. **Translator Agent:** Real-time translation & script normalization across **English**, **Urdu Nastaliq**, **Shahmukhi Punjabi (`pnb`)**, and **Roman Urdu**.
5. **Knowledge (RAG) Agent:** Executes 4-Stage Hybrid RAG v2.0 with grounded citations and `<0.70` refusal gate.
6. **HITL Escalation Agent:** Triggers warm handoff to `APP-CHAT` Shared Inbox with SLA timer, transcript, and Reference Ticket #.
7. **Vision & OCR Agent:** Drives 3-Tier Self-Owned OCR -> Auto-Fill Form Popup workflows.
8. **Analytics & Spend-Tracking Agent:** Tracks per-agent token consumption, `DECIMAL(18,4)` PKR spend, resolution rate, and budget threshold alerts.

### Five Strict Variable Scopes (Zero Cross-Session Data Leakage)
* `workflow.*` — Ephemeral variables alive only for a single workflow execution.
* `conversation.*` — Persistent for the active chat/voice session thread.
* `user.*` — Scoped strictly to the authenticated customer/staff user (`business_id + user_id`), e.g., preferred language, saved `My Garage` vehicle.
* `bot.*` — Shared read-only agent state (instructions, enabled tools, greeting).
* `config.*` — Encrypted tenant/environment settings & secrets (NEVER exposed to LLM prompts).

---

## 4. Automated Multilingual Evals, Visual Agent Map & Trace Debugger

1. **Automated Eval Runner (`agent_eval_suites` / `agent_eval_results`):** Before publishing any agent version live, Owners/Developers run automated golden test suites covering **Pakistani Urdu, Shahmukhi Punjabi, Roman Urdu, Hinglish, English, code-switching, out-of-scope traps, prompt-injection attacks, and `D-93` cost-masking checks**.
2. **Visual Agent Map & Step Trace:** Displays every node traversed, exact RAG chunks retrieved with cosine/BM25/RRF scores, exact MCP tools invoked with latency (ms), token count, and `DECIMAL(18,4)` PKR cost.

---

## 5. Embeddable `<HbcWebchat>` SDK & Agentic In-Chat Commerce (`PRD-ACOM-001..005`)

### 5.1 Embeddable Webchat SDK (`packages/webchat-sdk/`)
* Ships both as a React library (`<HbcWebchat />`, `<HbcWebchatFab />`, `useHbcWebchat()`) AND a 1-line `<script>` snippet for external WordPress, Shopify, or custom partner websites.
* **Bi-Directional Host Events:**
  * **Website -> Chat:** Passes active product SKU, user's `My Garage` vehicle (`Corolla 2014`), active cart contents, and storefront pricing mode (`Modes A–D`) silently into `conversation.*` context.
  * **Chat -> Website:** Triggers live host actions (`addToCart`, `openAutoFillFormPopup`, `navigateToCheckout`, `openQuickView`, `showProactiveBubble`).

### 5.2 End-to-End Agentic Commerce Flow (Recommend -> Preview -> Confirm -> ERP Order)
1. **Smart Discovery:** Shopper asks via Webchat, Customer Portal, Storefront, WhatsApp, Voice Call, or External MCP Host (e.g., *"Corolla 2014 ke aglay brake pads aur oil filter chahiye"*).
2. **Grounded Recommendation:** Agent invokes `inventory.search_parts` + `inventory.check_fitment` + `PricingService` (resolving exact customer tier / storefront Mode A–D) + honest 3-state stock (`IN_STOCK` / `ON_ORDER` / `REQUEST_SOURCING`).
3. **Interactive In-Chat Product Cards (`ui://commerce/product-carousel`):** Renders crisp cards with product photo, SKU (`<BdiCode>`), Guaranteed-Fit badge, live 3-state availability, UoM selector (Piece/Set/Box), customer-scoped price, and **Add to Basket / Order Now** buttons (or **Request Sourcing `#CD`** if out of stock).
4. **Explicit Confirmation Gate (`ui://commerce/order-confirm-card`):** Clicking **Order Now** displays itemized subtotal, applicable tax, delivery/counter-pickup selection, delivery address, and explicit **Confirm Order** button.
5. **Verified ERP Commit:** Confirming submits via idempotent `POST /v1/agent-commerce/confirm-chat-order` -> creates official `#SO` inside ERP Unified Order Hub (or `#CD` if sourcing), reserves stock cleanly, emits `sales.order.confirmed`, and returns live order tracking link inside chat.

---

## 6. Functional Requirements Register (`PRD-AST-001..011` & `PRD-ACOM-001..005`)

| ID | Requirement | Priority | Acceptance Verification |
| :--- | :--- | :---: | :--- |
| `PRD-AST-001` | `APP-AGENT-STUDIO` deploys identically as Embedded ERP module (`/app/ai/studio`), Standalone Plugin (`plugin.json`), and Public Commercial SaaS (`agents.haseebautos.com`) | P0 | Standalone plugin install/uninstall test passes with zero core modifications |
| `PRD-AST-002` | Visual Node Canvas supports all 4 node categories (Trigger, Intelligence/Tool, Logic/Safety, Output/UI) with DAG validation, Right-Click menus & Dexie Auto-Save | P0 | Multi-node workflow runs end-to-end with live node highlight trace |
| `PRD-AST-003` | Conversational "Build & Fix with AI" builder generates valid workflow graphs from Urdu/Roman Urdu/English prompts and repairs failing test replies | P1 | Urdu prompt generates valid RAG+MCP+HITL agent testable in preview sandbox |
| `PRD-AST-004` | Supports both deterministic workflow nodes and bounded `AutonomousAgentNode` with Thought-Process Inspector | P0 | Autonomous node halts cleanly at `MAX_TOOL_TURNS` and logs full trace |
| `PRD-AST-005` | Ships all 8 built-in reusable platform sub-agents (Summary, Personality, Policy, Translator, Knowledge, HITL, Vision/OCR, Spend-Tracking) | P0 | Each sub-agent toggleable per workspace with zero code edits |
| `PRD-AST-006` | Enforces 5 strict variable scopes (`workflow`, `conversation`, `user`, `bot`, `config`) preventing cross-session leaks & prompt secret exposure | P0 | Automated isolation test proves `config.*` never renders in LLM prompt or replies |
| `PRD-AST-007` | Ships Agents-as-Code ADK & `HbcZai` typed SDK (`extract`, `classify`, `validate`, `filter`, `generate`) | P1 | TypeScript ADK agent deploys via CLI and passes Zod schema contract tests |
| `PRD-AST-008` | Built-in automated Eval Runner tests Urdu, Shahmukhi Punjabi, Roman Urdu, English & security suites before publishing | P0 | Failing security/masking eval blocks production publish gate |
| `PRD-AST-009` | Commercial SaaS metering enforces per-plan workspace limits, token/tool quotas, tenant DB isolation & billing hooks via `SaaS-Control` | P1 | Quota exhaustion returns clean upgrade prompt without crashing ERP core |
| `PRD-AST-010` | Embeddable `<HbcWebchat>` React SDK & 1-line `<script>` support bi-directional Website <-> Chat events and sandboxed MCP Apps | P0 | External HTML demo page passes active SKU to chat and triggers Add-to-Cart back |
| `PRD-AST-011` | Pre-ships all 15 canonical ERP specialist agents (starting at `L1 Suggest / L2 Draft` per `L-06`) toggleable in AI Control Center | P0 | All 15 agents visible with individual autonomy, tool, and PKR budget controls |
| `PRD-ACOM-001` | Agents recommend products using Hybrid RAG + Vehicle Fitment + 3-State Live Stock + Server-Enforced Tier Pricing (`Modes A–D`) | P0 | Anonymous storefront chat never leaks wholesale dealer rates or cost prices |
| `PRD-ACOM-002` | Interactive in-chat Product Cards (`ui://commerce/product-carousel`) render photo, SKU, fitment, stock badge, UoM picker & Order CTA | P0 | Card renders cleanly inside Webchat, Portal & external MCP Apps host |
| `PRD-ACOM-003` | In-chat Order Confirmation Card requires explicit human **Confirm Order** click before creating `#SO` in ERP Unified Order Hub | P0 | Zero orders created without explicit Confirm click; confirmed `#SO` reserves stock |
| `PRD-ACOM-004` | Proactive outbound commerce triggers notify opted-in customers via Reverb/WhatsApp/Webchat on `#CD` arrival or abandoned cart | P1 | GRN arrival triggers bilingual customer notification respecting opt-out & budget caps |
| `PRD-ACOM-005` | Per-tenant/per-agent monthly `DECIMAL(18,4)` PKR spend caps and 1-click Admin/Super Ghost Kill Switch halt runaway runs instantly | P0 | Kill switch stops active agent executions within 2 seconds |
