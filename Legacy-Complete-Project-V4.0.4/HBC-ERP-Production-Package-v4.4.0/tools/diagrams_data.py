#!/usr/bin/env python3
"""Single diagram source of truth for the /15-DIAGRAMS tree.

Every diagram is defined ONCE as structured data; the emitter derives Mermaid,
Draw.io XML, SVG and PNG from the same model, which guarantees the
one-to-one Mermaid<->Draw.io rule.

Kinds:
  graph    - nodes/edges, rendered graph TD / graph LR
  erd      - entities with typed fields, rendered mermaid erDiagram
  sequence - participants + messages, rendered mermaid sequenceDiagram
  journey  - sections with scored tasks, rendered mermaid journey

Colors (documented in 00-GOVERNANCE/Documentation-Standards.md):
  client=#DAE8FC  core=#D5E8D4  data=#FFE6CC  risk=#F8CECC
  ai=#E1D5E7      pack=#FFF2CC  ext=#F5F5F5   decision=#ffffff
"""

import json
from pathlib import Path

_DOMAINS_JSON = json.load(open("/home/z/my-project/build/mined/domains.json"))

C_CLIENT = "client"
C_CORE = "core"
C_DATA = "data"
C_RISK = "risk"
C_AI = "ai"
C_PACK = "pack"
C_EXT = "ext"
C_DECISION = "decision"

FILL = {
    C_CLIENT: "#DAE8FC", C_CORE: "#D5E8D4", C_DATA: "#FFE6CC", C_RISK: "#F8CECC",
    C_AI: "#E1D5E7", C_PACK: "#FFF2CC", C_EXT: "#F5F5F5", C_DECISION: "#FFFFFF",
}
STROKE = {
    C_CLIENT: "#6C8EBF", C_CORE: "#82B366", C_DATA: "#D79B00", C_RISK: "#B85450",
    C_AI: "#9673A6", C_PACK: "#D6B656", C_EXT: "#666666", C_DECISION: "#333333",
}

SRC_DOCS = {
    "gov": "/00-GOVERNANCE/Architecture-Principles.md",
    "exec": "/01-EXECUTIVE/Vision-and-Roadmap.md",
    "prod": "/02-PRODUCT/Master-PRD.md",
    "journeys": "/02-PRODUCT/User-Journeys.md",
    "screens": "/02-PRODUCT/Screen-Catalog.md",
    "uxflows": "/03-UX/Screen-Flows.md",
    "nav": "/03-UX/Navigation-Architecture.md",
    "sad": "/04-ARCHITECTURE/Master-SAD.md",
    "ctx": "/04-ARCHITECTURE/System-Context.md",
    "container": "/04-ARCHITECTURE/Container-Architecture.md",
    "component": "/04-ARCHITECTURE/Component-Architecture.md",
    "deploy": "/04-ARCHITECTURE/Deployment-Architecture.md",
    "ddd": "/05-DATABASE/Master-DDD.md",
    "erd": "/05-DATABASE/ERD.md",
    "dict": "/05-DATABASE/Data-Dictionary.md",
    "api": "/06-API/Master-API-Specification.md",
    "events": "/06-API/Event-Catalog.md",
    "webhooks": "/06-API/Webhooks.md",
    "sdk": "/07-PLUGINS/Plugin-SDK.md",
    "market": "/07-PLUGINS/Marketplace-Specification.md",
    "mob": "/08-MOBILE/Android-Architecture.md",
    "ios": "/08-MOBILE/iOS-Architecture.md",
    "sync": "/08-MOBILE/Offline-Sync.md",
    "desktop": "/09-DESKTOP/Windows-Architecture.md",
    "extdoc": "/10-EXTENSIONS/Chrome-Extension.md",
    "wf": "/11-AUTOMATION/Workflow-Engine.md",
    "ai": "/12-AI/AI-Agent-Framework.md",
    "mcp": "/12-AI/MCP-Architecture.md",
    "sec": "/13-SECURITY/Security-Architecture.md",
    "threat": "/13-SECURITY/Threat-Model.md",
    "rbac": "/13-SECURITY/RBAC.md",
    "infra": "/14-INFRASTRUCTURE/DevOps.md",
}

def n(i, label, color=C_CORE, shape="round"):
    return {"id": i, "label": label, "color": color, "shape": shape}

def e(a, b, label="", dashed=False):
    return {"a": a, "b": b, "label": label, "dashed": dashed}

def g(i, title, folder, src, direction, nodes, edges, groups=None, note=""):
    return {
        "id": i, "title": title, "folder": folder, "source_doc": SRC_DOCS[src],
        "kind": "graph", "direction": direction, "nodes": nodes, "edges": edges,
        "groups": groups or {}, "note": note,
    }

def d(i, title, folder, src, mermaid, note=""):
    return {"id": i, "title": title, "folder": folder, "source_doc": SRC_DOCS[src],
            "kind": "derived", "mermaid": mermaid, "note": note}

# =====================================================================
# GRAPH DIAGRAMS
# =====================================================================

DIAGRAMS = []

# ---------------------------------------------------------------- blueprints
DIAGRAMS.append(g("D-MASTER", "Master System Blueprint", "Blueprints", "sad", "TD", [
    n("pwa", "PWA client - React 19 + react-table v9", C_CLIENT),
    n("desk", "Desktop shell - Tauri 2.x", C_CLIENT),
    n("mob", "Mobile shell - Capacitor 8", C_CLIENT),
    n("localai", "Local AI runtime - WebLLM / Ollama", C_AI),
    n("ux", "4-layer UX stack + 10 SURF surfaces", C_CORE),
    n("vce", "VCE voice-first Urdu intent parsing", C_AI),
    n("auth", "Identity + RBAC - server-enforced", C_CORE),
    n("item", "Catalogue + Pricing", C_CORE),
    n("stock", "Inventory ledger - stock_movements only", C_CORE),
    n("sale", "Sales + POS engine", C_CORE),
    n("jrn", "Finance journal - balanced-only posting", C_CORE),
    n("syn", "Sync kernel - outbox + change feed + 423 quarantine", C_CORE),
    n("aud", "Audit trail - append-only", C_CORE),
    n("proc", "Purchasing + GRN 8-stage", C_PACK),
    n("van", "Field + Van custody", C_PACK),
    n("packs", "Country / Industry / Plugin packs", C_PACK),
    n("db", "MariaDB 10.11+ source of truth", C_DATA, "cyl"),
    n("redis", "Redis queues + locks (from P2)", C_DATA, "cyl"),
    n("idb", "IndexedDB per device - Dexie 4", C_DATA, "cyl"),
], [
    e("pwa", "ux"), e("desk", "ux"), e("mob", "ux"),
    e("localai", "pwa", "device probe gate", True),
    e("ux", "vce"), e("vce", "sale"),
    e("sale", "stock"), e("sale", "jrn"), e("proc", "stock"), e("van", "stock"),
    e("stock", "syn"), e("syn", "db"), e("sale", "db", "idempotent write"),
    e("auth", "aud"), e("packs", "auth", "manifest permissions", True),
    e("item", "sale", "price resolution"),
    e("jrn", "db"), e("stock", "db"),
    e("pwa", "idb", "offline first", True), e("idb", "syn", "sync on reconnect", True),
], {
    "Client Layer": ["pwa", "desk", "mob", "localai"],
    "Experience Layer": ["ux", "vce"],
    "Neutral Core Kernel": ["auth", "item", "stock", "sale", "jrn", "syn", "aud"],
    "Extension Modules + Packs": ["proc", "van", "packs"],
    "Data Layer": ["db", "redis", "idb"],
}, note="One page orientation map of the whole platform; every /04-ARCHITECTURE section cites a deeper cut."))

DIAGRAMS.append(g("D-MODMONO", "Modular Monolith - 15 Domain Modules", "Blueprints", "sad", "LR", [
    n("gw", "Caddy TLS + WAF", C_CLIENT, "rect"),
    n("api", "Laravel 13 modular monolith", C_CORE, "rect"),
    n("m1", "Identity", C_CORE), n("m2", "Catalogue", C_CORE), n("m3", "Pricing", C_CORE),
    n("m4", "Inventory", C_CORE), n("m5", "Purchasing", C_CORE), n("m6", "Sales", C_CORE),
    n("m7", "Customers", C_CORE), n("m8", "Field", C_CORE), n("m9", "Finance", C_CORE),
    n("m10", "Growth", C_CORE), n("m11", "Messaging", C_CORE), n("m12", "AI", C_AI),
    n("m13", "Platform", C_CORE), n("m14", "Integrations", C_CORE), n("m15", "Vendor", C_CORE),
    n("bus", "Outbox + event rows (same TX)", C_DATA, "cyl"),
], [
    e("gw", "api"),
    e("m1", "api", "published interface only", True), e("m2", "api"), e("m3", "api"),
    e("m4", "api"), e("m5", "api"), e("m6", "api"), e("m7", "api"), e("m8", "api"),
    e("m9", "api"), e("m10", "api"), e("m11", "api"), e("m12", "api"), e("m13", "api"),
    e("m14", "api"), e("m15", "api"),
    e("m6", "bus", "domain events"), e("m5", "bus"), e("m4", "bus"), e("m9", "bus"),
], {
    "Edge": ["gw"],
    "Single Deployable - app/Modules/*": ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "m12", "m13", "m14", "m15"],
    "Same-Transaction Outbox": ["bus"],
}, note="Boundary enforced by an architecture test: importing another module's model class fails the build."))

DIAGRAMS.append(g("D-MICRO", "Extraction Seams - Future Microservice Cut", "Blueprints", "sad", "LR", [
    n("gw", "API gateway", C_CLIENT),
    n("id", "Identity svc", C_CORE), n("inv", "Inventory svc", C_CORE),
    n("sal", "Sales svc", C_CORE), n("pur", "Purchasing svc", C_CORE),
    n("fin", "Finance svc", C_CORE), n("syn", "Sync svc", C_CORE),
    n("ai", "AI svc", C_AI), n("msg", "Messaging svc", C_CORE),
    n("bus", "Event bus", C_DATA, "cyl"),
], [
    e("gw", "id"), e("gw", "inv"), e("gw", "sal"), e("gw", "pur"),
    e("sal", "bus"), e("pur", "bus"), e("inv", "bus"),
    e("bus", "fin"), e("bus", "syn"), e("bus", "msg"), e("bus", "ai"),
], note="Planned, not runtime. Each seam corresponds to one module already isolated behind a published interface (D-MODMONO)."))

DIAGRAMS.append(g("D-DEPLOY", "Self-Hosted Deployment View", "Blueprints", "deploy", "TD", [
    n("lan", "LAN devices - POS, desktop, mobile, scanner", C_CLIENT),
    n("caddy", "Caddy - TLS termination + WAF rules", C_CLIENT, "rect"),
    n("fpm", "PHP-FPM 8.4 - Laravel app", C_CORE, "rect"),
    n("ssr", "SSE + Reverb realtime channel", C_CORE, "rect"),
    n("wk", "Queue worker daemon + scheduler", C_CORE, "rect"),
    n("db", "MariaDB 10.11.19+ - source of truth", C_DATA, "cyl"),
    n("redis", "Redis - queues, locks, cache (P2+)", C_DATA, "cyl"),
    n("bak", "Nightly encrypted backup target", C_DATA, "cyl"),
    n("probe", "ULID request-id propagation across all hops", C_AI),
], [
    e("lan", "caddy"), e("caddy", "fpm"), e("caddy", "ssr"),
    e("fpm", "db"), e("fpm", "redis"), e("wk", "db"), e("wk", "redis"),
    e("db", "bak", "PITR + nightly", True),
    e("probe", "fpm", "X-Request-Id header", True), e("probe", "wk", True),
], {
    "One Box - on-prem or VPS": ["caddy", "fpm", "ssr", "wk", "db", "redis"],
    "Clients": ["lan"], "Resilience": ["bak", "probe"],
}, note="Host reality: shared hosting constrains MySQL day one - MariaDB is the locked source of truth (D-11)."))

DIAGRAMS.append(g("D-PLUGIN", "Plugin Security Law - Sandbox Runtime", "Blueprints", "sdk", "TD", [
    n("mkt", "Marketplace / local plugin zip", C_PACK),
    n("man", "10-field manifest - declared permissions", C_PACK),
    n("scan", "Static scan + sandboxed test run", C_AI, "rect"),
    n("vet", "Verified?", C_DECISION, "diamond"),
    n("san", "Sandbox runtime - no direct DB", C_RISK, "rect"),
    n("perm", "Permission contract - R / W / X scopes", C_CORE),
    n("slot", "UI slot injection - predefined slots only", C_CLIENT),
    n("view", "Read-only DB view for unverified plugins", C_DATA, "cyl"),
    n("bus", "Event bus subscription", C_DATA, "cyl"),
    n("hist", "Historical transaction protection - uninstall never deletes", C_RISK, "rect"),
], [
    e("mkt", "man"), e("man", "scan"), e("scan", "vet"),
    e("vet", "san", "approved"), e("vet", "mkt", "rejected: feedback", True),
    e("san", "perm"), e("san", "slot"), e("san", "view"), e("san", "bus"),
    e("san", "hist", "lifecycle rule", True),
], note="Owner customizations and authorization are separate (D-93): plugins never bypass server-side policy."))

DIAGRAMS.append(g("D-MULTITENANT", "Multi-Tenant Isolation View", "Blueprints", "sad", "TD", [
    n("req", "Request", C_CLIENT),
    n("res", "Tenant resolver - domain / header", C_CORE, "rect"),
    n("ctx", "Tenant context - business + branch + warehouse", C_CORE, "rect"),
    n("scope", "Row scope - business_id on every business table", C_CORE, "rect"),
    n("quota", "Entitlement + quota check", C_CORE, "rect"),
    n("pack", "Pack + theme activation per tenant", C_PACK),
    n("own", "3-way inventory ownership - holder / financial / fulfilment", C_CORE, "rect"),
    n("db", "Shared schema - scoped queries only", C_DATA, "cyl"),
], [
    e("req", "res"), e("res", "ctx"), e("ctx", "scope"), e("scope", "db"),
    e("ctx", "quota"), e("ctx", "pack"), e("scope", "own"),
], note="Tenancy and isolation rules: Backend PRD part 2.4; cross-tenant leak is a P0 defect by definition."))

DIAGRAMS.append(g("D-WL", "White-Label + Theming View", "Blueprints", "sad", "LR", [
    n("core", "Neutral core - no hardcoded brand", C_CORE, "rect"),
    n("tok", "Design tokens - 3 structural themes x 8 skins", C_PACK),
    n("typo", "Typography studio - 16px+ mobile / 14px+ desktop floors", C_PACK),
    n("dom", "Domain mapping - custom domains + SSL", C_PACK),
    n("lic", "Pack licensing on / off per tenant", C_PACK),
    n("t1", "Tenant brand A", C_CLIENT), n("t2", "Tenant brand B", C_CLIENT),
    n("hbc", "haseebautos.com - canonical", C_CLIENT),
], [
    e("core", "tok"), e("tok", "typo"), e("core", "dom"), e("core", "lic"),
    e("tok", "t1"), e("tok", "t2"), e("dom", "hbc"),
], note="Themes are additive packages (D-94): installing one never destroys another."))

DIAGRAMS.append(g("D-MKT", "Marketplace Governance View", "Blueprints", "market", "LR", [
    n("dev", "Developer", C_EXT),
    n("sub", "Submit plugin + manifest", C_PACK),
    n("scan", "Static scan + sandboxed test run", C_AI, "rect"),
    n("rev", "Approved?", C_DECISION, "diamond"),
    n("pub", "Marketplace listing", C_PACK),
    n("fb", "Feedback + resubmit", C_RISK),
    n("inst", "Tenant install - R/W/X prompt", C_CLIENT),
    n("slot", "UI slot injection only", C_CLIENT),
    n("up", "Update + version history", C_PACK),
], [
    e("dev", "sub"), e("sub", "scan"), e("scan", "rev"),
    e("rev", "pub", "yes"), e("rev", "fb", "no"), e("fb", "sub"),
    e("pub", "inst"), e("inst", "slot"), e("pub", "up"),
], note="Non-destructive lifecycle (D-103): install / enable / disable / update / uninstall* / delete* - historical transactions always survive."))

DIAGRAMS.append(g("D-EVENTBUS", "Event Bus - 64 Catalogue Events", "Blueprints", "events", "LR", [
    n("e1", "sales.invoice.posted", C_CORE), n("e2", "inventory.stock.moved", C_CORE),
    n("e3", "purchasing.grn.posted", C_CORE), n("e4", "field.van.custody", C_CORE),
    n("e5", "sync.conflict.quarantined", C_RISK), n("e6", "finance.journal.imbalance", C_RISK),
    n("e7", "ai.approval.requested", C_AI), n("e8", "fiscal.cleared", C_CORE),
    n("out", "Outbox dispatcher - signed webhooks, retry + backoff + dead-letter", C_DATA, "cyl"),
    n("wh", "Subscriber webhooks per tenant", C_EXT),
    n("ntf", "Notification dispatcher", C_CORE), n("aud", "Audit sinker", C_CORE),
    n("bi", "Analytics rollup", C_DATA), n("ai2", "AI agent triggers", C_AI),
], [
    e("e1", "out"), e("e2", "out"), e("e3", "out"), e("e4", "out"),
    e("e5", "out"), e("e6", "out"), e("e7", "out"), e("e8", "out"),
    e("out", "wh", "signed + replayable"), e("out", "ntf"), e("out", "aud"), e("out", "bi"), e("out", "ai2"),
], note="64 event types in 13 families; a type is never renamed inside an API version (Backend PRD Appendix B)."))

DIAGRAMS.append(g("D-ULID", "ULID Correlation - Global Transaction Tracing", "Blueprints", "sad", "LR", [
    n("gw", "Gateway - mint one ULID per request", C_AI, "rect"),
    n("hdr", "X-Request-Id header propagation", C_AI, "rect"),
    n("m1", "Identity", C_CORE), n("m6", "Sales", C_CORE), n("m4", "Inventory", C_CORE),
    n("m9", "Finance", C_CORE), n("m5", "Purchasing", C_CORE),
    n("log", "Structured log rows - sorted by ULID timestamp", C_DATA, "cyl"),
    n("trk", "Single-screen transaction trace - demand to dispatch", C_CLIENT, "rect"),
    n("saga", "Saga state rows for multi-step flows", C_DATA, "cyl"),
], [
    e("gw", "hdr"), e("hdr", "m1"), e("hdr", "m6"), e("hdr", "m4"), e("hdr", "m9"), e("hdr", "m5"),
    e("m6", "log"), e("m4", "log"), e("m9", "log"), e("m5", "log"),
    e("log", "trk", "filter by one ULID"), e("m6", "saga", "step 7 failed? show owner", True),
], note="Expert adoption ADOPT-01: ULIDs replace raw UUIDs so logs sort chronologically and one ID reconstructs the full lifecycle."))

# ---------------------------------------------------------------- workflows
DIAGRAMS.append(g("D-WF-REQUEST", "Canonical Request Lifecycle (every write)", "Workflows", "api", "TD", [
    n("req", "Request", C_CLIENT),
    n("tls", "TLS termination + WAF", C_CLIENT, "rect"),
    n("authn", "Authenticate - Sanctum cookie / device token", C_CORE, "rect"),
    n("ten", "Resolve tenant, branch, warehouse scope", C_CORE, "rect"),
    n("ent", "Entitlement + quota check", C_CORE, "rect"),
    n("authz", "Policy check + field-level permission", C_CORE, "rect"),
    n("val", "Validate - schema, then domain rules", C_CORE, "rect"),
    n("idem", "Idempotency key seen?", C_DECISION, "diamond"),
    n("replay", "Return stored response", C_EXT, "rect"),
    n("tx", "Begin transaction", C_DATA, "rect"),
    n("dom", "Domain service - pricing, stock, posting", C_CORE, "rect"),
    n("evt", "Write domain change + event row", C_DATA, "rect"),
    n("out", "Enqueue outbox - webhooks, notifications, search", C_DATA, "rect"),
    n("com", "Commit", C_DATA, "rect"),
    n("resp", "Response envelope + trace id", C_CLIENT, "rect"),
], [
    e("req", "tls"), e("tls", "authn"), e("authn", "ten"), e("ten", "ent"), e("ent", "authz"),
    e("authz", "val"), e("val", "idem"), e("idem", "replay", "yes"), e("idem", "tx", "no"),
    e("tx", "dom"), e("dom", "evt"), e("evt", "out"), e("out", "com"), e("com", "resp"),
], note="Backend PRD part 1.3 verbatim flow; every mutation passes through all gates, no exceptions for internal callers."))

DIAGRAMS.append(g("D-WF-GRN", "8-Stage Physical Receiving + GRN", "Workflows", "prod", "TD", [
    n("po", "PO #PO-* released for receipt", C_PACK),
    n("s1", "1 Gate entry #GE-* - gate staff + vendor papers", C_CORE),
    n("s2", "2 Receiving bay - physical staging", C_CORE),
    n("s3", "3 PO matching - lines vs ordered", C_CORE),
    n("s4", "4 Physical counting - units scanned", C_CORE),
    n("s5", "5 Discrepancy recording - damaged to QUARANTINE_DAMAGED", C_RISK),
    n("s6", "6 GRN draft #GRN-* - receiving officer", C_CORE),
    n("s7", "7 Supervisor approval + posting - inventory credited", C_CORE),
    n("s8", "8 Bin putaway - location assigned", C_CORE),
    n("part", "PARTIAL_GRN - PO stays open for shortfall", C_RISK),
    n("qr", "Quick receive - one click", C_PACK),
], [
    e("po", "s1"), e("s1", "s2"), e("s2", "s3"), e("s3", "s4"), e("s4", "s5"),
    e("s5", "s6"), e("s6", "s7"), e("s7", "s8"),
    e("s7", "part", "short received", True),
    e("qr", "s7", "server silently replays stages 1-6", True),
], note="PRD-GRN-011 / D-101. Seven separated responsibilities from Procurement Officer to Inventory System; PO != GRN != Inventory != Supplier Invoice."))

DIAGRAMS.append(g("D-WF-VAN", "Van Stock Custody - Issue to EOD Settlement", "Workflows", "prod", "TD", [
    n("plan", "1 Route planning", C_CORE),
    n("srq", "2 Stock requisition #SRQ-*", C_CORE),
    n("resv", "3 Stock reservation", C_CORE),
    n("pick", "4 Picking + packing", C_CORE),
    n("siv", "5 Stock issue voucher #SIV-*", C_CORE),
    n("gp", "6 Delivery challan + gate pass #GP-*", C_CORE),
    n("hand", "7 Salesman loading + handover sign-off", C_CORE),
    n("van", "8 Van inventory updated - custody MAIN_WAREHOUSE to VAN_ROUTE_STOCK", C_CORE),
    n("sell", "Route sales + collections (offline capable)", C_CLIENT),
    n("ret", "Customer returns + unsold returns intake", C_RISK),
    n("eod", "EOD settlement - Expected = Issued - Sold + Returns - Damaged", C_DECISION, "diamond"),
    n("flag", "Variance flagged - supervisor sign-off, never silent", C_RISK),
], [
    e("plan", "srq"), e("srq", "resv"), e("resv", "pick"), e("pick", "siv"),
    e("siv", "gp"), e("gp", "hand"), e("hand", "van"),
    e("van", "sell"), e("sell", "ret"), e("sell", "eod"), e("ret", "eod"),
    e("eod", "flag", "variance"), e("eod", "van", "clean - custody closes"),
], note="PRD-VAN-012 / D-102. Custody transfer records zero revenue at issue time; settlement is deterministic and non-silent."))

DIAGRAMS.append(g("D-WF-DEMAND", "Customer Demand to Fulfilment - 9 Steps", "Workflows", "prod", "TD", [
    n("cd", "1 Customer demand #CD-* - POS / field / portal", C_CLIENT),
    n("ver", "2 Demand verification - Available / Partial / Not Available", C_CORE, "rect"),
    n("pr", "3 Purchase requisition #PR-*", C_PACK),
    n("po", "4 Purchase order #PO-*", C_PACK),
    n("sup", "5 Vendor supplies goods", C_EXT),
    n("grn", "6 Goods receiving + GRN #GRN-*", C_CORE),
    n("inv", "7 Inventory updated", C_CORE),
    n("sa", "8 Stock allocation #SA-*", C_CORE),
    n("del", "9 Delivery method - counter collection / home delivery", C_CLIENT),
    n("mp", "Marketplace order #MP-* - isolated fulfilment", C_PACK),
], [
    e("cd", "ver"), e("ver", "pr", "not available"), e("pr", "po"), e("po", "sup"),
    e("sup", "grn"), e("grn", "inv"), e("inv", "sa"), e("sa", "del"),
    e("ver", "del", "available now"),
    e("mp", "inv", "fulfils from stock only - never auto-PO", True),
], note="PRD-ORD-010 / D-100. Four order categories never merge; demand closes only at 100% delivered quantity."))

DIAGRAMS.append(g("D-WF-SYNC", "Offline Sync - Context-Aware Conflict Resolution", "Workflows", "sync", "TD", [
    n("ls", "Local sale / capture on device", C_CLIENT),
    n("q", "Dexie outbox queue - device is source of record", C_DATA, "cyl"),
    n("up", "Batch upload on reconnect - local sales first", C_CLIENT, "rect"),
    n("vld", "Server validate + replay idempotency keys", C_CORE, "rect"),
    n("ok", "Post to kernel - change feed + outbox", C_CORE, "rect"),
    n("cls", "Entity class check", C_DECISION, "diamond"),
    n("low", "Low-risk metadata fields - LWW auto-resolve", C_CORE, "rect"),
    n("high", "High-risk stock / pricing / financial fields", C_RISK, "rect"),
    n("q423", "HTTP 423 Locked + quarantine queue", C_RISK),
    n("dash", "Managerial dispute dashboard - Node A vs Node B evidence", C_CLIENT, "rect"),
    n("hum", "Human decides - winner / back-order / split", C_DECISION, "diamond"),
    n("fix", "Resolution posts + audit trail", C_CORE, "rect"),
], [
    e("ls", "q"), e("q", "up", "connection restored"), e("up", "vld"),
    e("vld", "cls", "conflict detected"), e("vld", "ok", "no conflict"),
    e("cls", "low", "low risk"), e("cls", "high", "critical entity"),
    e("high", "q423"), e("q423", "dash"), e("dash", "hum"), e("hum", "fix"),
    e("ok", "q", "change feed back to device", True),
], note="Expert adoption ADOPT-02 replaces blanket LWW: critical entity classes (stock qty, prices, financials) always require human-in-the-loop quarantine resolution. Quarantine processing and replay posting run under MariaDB-native row locks (SELECT ... FOR UPDATE, ADOPT-04) so high-concurrency replays cannot double-post or lose updates."))

DIAGRAMS.append(g("D-WF-BREAKGLASS", "Break-Glass Emergency Override", "Workflows", "sec", "TD", [
    n("block", "Operation blocked by policy - margin hidden / GRN steps pending", C_RISK),
    n("cond", "Break-glass condition met?", C_DECISION, "diamond"),
    n("trig", "Trigger register - VIP waiting > 30 min, authority outage, physical emergency", C_PACK),
    n("step", "Step-up auth - manager PIN + biometric", C_AI, "rect"),
    n("scope", "Temporary elevated scope - e.g. margin view 15 min / skip GRN 3-6", C_RISK, "rect"),
    n("act", "Operation executes - business continues", C_CLIENT, "rect"),
    n("alert", "Immutable owner alert - who / when / why / what bypassed", C_RISK, "rect"),
    n("audit", "Red-flag audit entry + dashboard banner", C_RISK, "rect"),
    n("rev", "Post-incident review window", C_PACK),
], [
    e("block", "cond"), e("cond", "trig", "check register"), e("cond", "block", "no - stays blocked", True),
    e("trig", "step", "declared trigger"), e("step", "scope"), e("scope", "act"),
    e("act", "alert", "same second, non-dismissable"), e("alert", "audit"), e("audit", "rev"),
], note="Expert adoption ADOPT-03: the system halts business only through a governed bypass, never through silent rule bending."))

DIAGRAMS.append(g("D-WF-POS", "POS Checkout Flow", "Workflows", "prod", "TD", [
    n("scan", "Scan / search - always-focused field", C_CLIENT),
    n("amb", "Ambiguous barcode?", C_DECISION, "diamond"),
    n("cho", "Chooser - candidates with fitment + stock", C_CLIENT, "rect"),
    n("cart", "Cart line add - 8 named carts, QTY*CODE multiplier", C_CLIENT, "rect"),
    n("cust", "Customer chip - balance + credit + price level", C_CLIENT, "rect"),
    n("dem", "Open demands shown at checkout", C_PACK, "rect"),
    n("pay", "Payment - method tiles + split + change helper", C_CLIENT, "rect"),
    n("cred", "Credit limit exceeded?", C_DECISION, "diamond"),
    n("appr", "Supervisor approval route", C_RISK, "rect"),
    n("post", "Complete sale - idempotent, posts state", C_CORE, "rect"),
    n("rec", "Receipt - 58/80mm + A4, fiscal QR when cleared", C_CLIENT, "rect"),
    n("off", "Offline sale - provisional marker, sync later", C_RISK, "rect"),
], [
    e("scan", "amb"), e("amb", "cho", "yes"), e("amb", "cart", "no"),
    e("cho", "cart"), e("cart", "cust"), e("cust", "dem"), e("dem", "pay"),
    e("pay", "cred"), e("cred", "appr", "yes"), e("cred", "post", "no"),
    e("appr", "post"), e("post", "rec"),
    e("post", "off", "network down", True), e("off", "rec", "provisional", True),
], note="Cashier never leaves the scan field; every branch resolves inside the POS surface (Screen-Catalog SCR-POS family)."))

DIAGRAMS.append(g("D-WF-RETURN", "Return + Claim Channels", "Workflows", "prod", "TD", [
    n("custret", "Customer return - counter or delivery", C_CLIENT),
    n("vanret", "Unsold van stock return", C_PACK),
    n("dmg", "Damaged stock - QUARANTINE_DAMAGED", C_RISK),
    n("claim", "Vendor / customer claim", C_PACK),
    n("insp", "Return inspection - disposition rules", C_CORE, "rect"),
    n("restock", "Restock to sellable location", C_CORE, "rect"),
    n("scrap", "Scrap / write-off approval", C_RISK, "rect"),
    n("cred", "Credit note / refund / exchange", C_CORE, "rect"),
    n("led", "Ledger + movement rows posted", C_DATA, "cyl"),
], [
    e("custret", "insp"), e("vanret", "insp"), e("dmg", "insp"), e("claim", "insp"),
    e("insp", "restock", "sellable"), e("insp", "scrap", "unusable"),
    e("insp", "cred"), e("restock", "led"), e("scrap", "led"), e("cred", "led"),
], note="Four distinct return channels (PRD-VAN-012); every disposition ends in movements + ledger, never a silent edit."))

# ---------------------------------------------------------------- amendments (v4.1.0: ADOPT-04/05/06)
DIAGRAMS.append(g("D-SAGA", "Saga Orchestration - Compensating Transactions", "Blueprints", "sad", "TD", [
    n("start", "Saga started - cross-module workflow (9-step demand chain)", C_CLIENT, "rect"),
    n("s1", "Step A - GRN created (Purchasing)", C_CORE),
    n("s2", "Step B - Inventory update via event bus", C_CORE),
    n("ok", "Success?", C_DECISION, "diamond"),
    n("c1", "Compensate - GRN auto-reverts to PENDING_SYNC (held, not posted)", C_RISK),
    n("lock", "Retry under MariaDB row lock - SELECT ... FOR UPDATE", C_AI, "rect"),
    n("done", "Saga completed - GRN posted + inventory consistent", C_CORE),
    n("hold", "Max attempts reached - saga HELD + ops alert + no partial state", C_RISK),
    n("row", "Saga instance + step rows track every state change", C_DATA, "cyl"),
], [
    e("start", "s1"), e("s1", "s2"), e("s2", "ok"),
    e("ok", "done", "yes"), e("ok", "c1", "no - step B failed"),
    e("c1", "lock"), e("lock", "s2", "re-execute step B"),
    e("lock", "hold", "attempts exhausted"),
    e("done", "row", "audit"), e("c1", "row"), e("hold", "row"),
], note="ADOPT-05 (D-105): every cross-module step codes its undo. Compensation is automatic, bounded and never leaves a posted document contradicted by its own event."))

DIAGRAMS.append(g("D-CFGTRACE", "Configuration Trace - 10-Scope Inheritance Resolution", "Blueprints", "sad", "LR", [
    n("q", "Inspect any field / price / visibility value", C_CLIENT, "rect"),
    n("l1", "1 GLOBAL", C_PACK), n("l2", "2 BUSINESS", C_PACK), n("l3", "3 BRANCH", C_PACK),
    n("l4", "4 MODULE", C_PACK), n("l5", "5 PAGE_COMPONENT", C_PACK), n("l6", "6 ROLE", C_PACK),
    n("l7", "7 USER", C_PACK), n("l8", "8 DEVICE", C_PACK), n("l9", "9 WORKFLOW", C_PACK),
    n("l10", "10 RECORD", C_PACK),
    n("res", "Effective value + winning layer", C_DECISION, "diamond"),
    n("why", "Reason text, set-by, set-at, version", C_DATA, "rect"),
    n("ui", "Trace panel in Owner Power Panel (read-only)", C_CLIENT, "rect"),
], [
    e("q", "l1"), e("l1", "l2"), e("l2", "l3"), e("l3", "l4"), e("l4", "l5"),
    e("l5", "l6"), e("l6", "l7"), e("l7", "l8"), e("l8", "l9"), e("l9", "l10"),
    e("l10", "res"), e("res", "why"), e("why", "ui"),
], note="ADOPT-06 (D-106): the first override in the chain wins; the trace tool walks all ten scopes and answers why any value is what it is - in one read-only panel."))

# ---------------------------------------------------------------- C4
DIAGRAMS.append(g("D-C4-L1", "C4 Context - Level 1", "C4", "ctx", "TD", [
    n("ow", "Owner", C_EXT), n("ca", "Cashier", C_EXT), n("po", "Purchaser", C_EXT),
    n("van", "Van salesman", C_EXT), n("ac", "Accountant", C_EXT), n("wh", "Warehouse staff", C_EXT),
    n("sup", "Support", C_EXT), n("cu", "Customer / B2B buyer", C_EXT),
    n("fbr", "Fiscal authority - FBR", C_EXT), n("sms", "SMS / WhatsApp provider", C_EXT),
    n("ai", "Cloud AI provider - fallback only", C_AI), n("mkt", "Marketplace channels", C_EXT),
    n("erp", "Haseeb Autos ERP - offline-first platform", C_CORE, "rect"),
], [
    e("ow", "erp"), e("ca", "erp"), e("po", "erp"), e("van", "erp"), e("ac", "erp"),
    e("wh", "erp"), e("sup", "erp"), e("cu", "erp"),
    e("erp", "fbr", "fiscal submission"), e("erp", "sms"), e("erp", "ai", "device-probed fallback", True),
    e("mkt", "erp", "channel orders in"), e("erp", "mkt", "listings out"),
], note="System context: ten SURF surfaces inside one platform box; all external systems on the right."))

DIAGRAMS.append(g("D-C4-L2", "C4 Containers - Level 2", "C4", "container", "TD", [
    n("spa", "PWA - React 19 + vite-plugin-pwa 2.0", C_CLIENT, "rect"),
    n("tau", "Tauri desktop shell", C_CLIENT, "rect"),
    n("cap", "Capacitor mobile shell", C_CLIENT, "rect"),
    n("ext", "Browser extension - Chrome / Edge / Brave / Opera / Firefox", C_CLIENT, "rect"),
    n("idb", "IndexedDB - Dexie 4 local store", C_DATA, "cyl"),
    n("ll", "Local AI - WebLLM / Ollama", C_AI, "cyl"),
    n("api", "Laravel 13 API - REST + SSE + Reverb", C_CORE, "rect"),
    n("aic", "AI connector - provider abstraction", C_AI, "rect"),
    n("wk", "Queue worker + scheduler", C_CORE, "rect"),
    n("db", "MariaDB - source of truth", C_DATA, "cyl"),
    n("rd", "Redis - queues + locks", C_DATA, "cyl"),
], [
    e("spa", "api"), e("tau", "api"), e("cap", "api"), e("ext", "api"),
    e("spa", "idb"), e("tau", "idb"), e("cap", "idb"), e("ext", "idb", "queued drafts", True),
    e("spa", "ll", "high-tier devices", True),
    e("aic", "api"), e("wk", "api"),
    e("api", "db"), e("api", "rd"), e("wk", "db"),
], {
    "Client Containers": ["spa", "tau", "cap", "ext", "idb", "ll"],
    "Server Containers": ["api", "aic", "wk"],
    "Data Containers": ["db", "rd"],
}, note="One contract for every container: same REST + SSE surface, same permission model, same event envelope."))

DIAGRAMS.append(g("D-C4-L3", "C4 Components - Level 3 (inside the API)", "C4", "component", "TD", [
    n("ten", "Tenant context resolver", C_CORE, "rect"),
    n("authz", "Policy + field-level permission engine", C_CORE, "rect"),
    n("price", "Pricing resolution service", C_CORE, "rect"),
    n("tax", "Tax resolution service", C_CORE, "rect"),
    n("stock", "Stock posting service", C_CORE, "rect"),
    n("post", "Journal poster - balanced only", C_CORE, "rect"),
    n("sync", "Sync ingest + conflict classifier", C_CORE, "rect"),
    n("qar", "Quarantine manager - 423 disputes", C_RISK, "rect"),
    n("bg", "Break-glass governor", C_RISK, "rect"),
    n("aud", "Audit recorder", C_CORE, "rect"),
    n("ntf", "Notification dispatcher", C_CORE, "rect"),
    n("plug", "Plugin host", C_AI, "rect"),
    n("trc", "ULID trace middleware", C_AI, "rect"),
], [
    e("ten", "authz"), e("authz", "price"), e("authz", "stock"), e("authz", "post"),
    e("stock", "sync"), e("sync", "qar"), e("qar", "bg", "escalation path", True),
    e("post", "aud"), e("plug", "authz", "declared scopes", True),
    e("trc", "ten", "mints + propagates X-Request-Id"),
], note="Every component is addressable through the module interface table (SAD part: Component Architecture)."))

# ---------------------------------------------------------------- screen flows
DIAGRAMS.append(g("D-SF-POS", "Screen Flow - POS Family", "Screen-Flows", "uxflows", "TD", [
    n("pos", "SCR-POS main", C_CLIENT),
    n("cho", "SCR-POS-CHOOSER", C_CLIENT),
    n("cus", "SCR-POS-CUSTOMER", C_CLIENT),
    n("dem", "SCR-POS-DEMANDS", C_CLIENT),
    n("held", "SCR-POS-HELD", C_CLIENT),
    n("pay", "SCR-POS-PAY", C_CLIENT),
    n("rec", "SCR-POS-RECEIPT", C_CLIENT),
    n("ret", "SCR-RETURN", C_CLIENT),
    n("ses", "SCR-CASH session", C_CLIENT),
], [
    e("pos", "cho", "ambiguous scan"), e("pos", "cus", "F2"), e("pos", "dem", "outstanding"),
    e("pos", "held", "F4"), e("pos", "pay", "F9"), e("pay", "rec"), e("pos", "ret"),
    e("ses", "pos", "open shift"), e("rec", "ses", "close shift", True),
], note="F-keys: F1 help, F2 customer, F3 discount, F4 hold, F9 pay, F12 complete - keyboard-first by design."))

DIAGRAMS.append(g("D-SF-PRODUCT", "Screen Flow - Catalogue Family", "Screen-Flows", "uxflows", "TD", [
    n("list", "SCR-PROD-LIST", C_CLIENT),
    n("det", "SCR-PROD-DETAIL", C_CLIENT),
    n("pri", "SCR-PROD-PRICING", C_CLIENT),
    n("bulk", "SCR-PROD-BULK", C_CLIENT),
    n("bar", "SCR-BARCODE", C_CLIENT),
    n("set", "SCR-SET-CATALOG", C_CLIENT),
    n("fit", "SCR-FITMENT", C_CLIENT),
], [
    e("list", "det", "row click"), e("det", "pri", "pricing tab"), e("det", "bar", "labels"),
    e("list", "bulk", "bulk tools"), e("set", "list", "categories / brands / units", True),
    e("list", "fit", "vehicle finder"),
], note="Every screen row in the catalog cites its endpoints; this flow is the approved navigation order."))

DIAGRAMS.append(g("D-SF-SHELL", "Screen Flow - Shell + Navigation", "Screen-Flows", "nav", "TD", [
    n("login", "SCR-LOGIN", C_CLIENT),
    n("shell", "SCR-SHELL app shell", C_CLIENT),
    n("search", "SCR-SEARCH", C_CLIENT),
    n("cmd", "SCR-CMD palette", C_CLIENT),
    n("notif", "SCR-NOTIF", C_CLIENT),
    n("sync", "SCR-SYNC centre", C_CLIENT),
    n("conf", "SCR-CONFLICT resolution", C_RISK),
    n("scan", "SCR-SCAN universal scanner", C_CLIENT),
    n("myw", "SCR-MYWORK queue", C_CLIENT),
    n("dash", "SCR-DASH owner dashboard", C_CLIENT),
], [
    e("login", "shell"), e("shell", "search", "global"), e("shell", "cmd"),
    e("shell", "notif"), e("shell", "sync"), e("sync", "conf", "MG + OW only"),
    e("shell", "scan"), e("shell", "myw"), e("shell", "dash"),
], note="Nav adapts: expanded / icon-only desktop (persisted), off-canvas + bottom bar mobile; disabled experiences show the reason, never hide."))

DIAGRAMS.append(g("D-SF-GRN", "Screen Flow - Receiving Family", "Screen-Flows", "uxflows", "TD", [
    n("polist", "SCR-PO-LIST", C_CLIENT),
    n("podet", "SCR-PO-DETAIL", C_CLIENT),
    n("grn", "SCR-GRN receiving", C_CLIENT),
    n("match", "SCR-PO-MATCH invoice matching", C_CLIENT),
    n("appr", "SCR-APPROVALS queue", C_CLIENT),
    n("pret", "SCR-PUR-RETURN", C_CLIENT),
    n("cmp", "SCR-SUP-COMPARE", C_CLIENT),
], [
    e("polist", "podet"), e("podet", "grn", "release to receiving"),
    e("grn", "appr", "supervisor approval"), e("grn", "match", "supplier invoice"),
    e("polist", "pret"), e("polist", "cmp"),
], note="Procurement (PO) and Warehouse Receiving (GRN) are role-separated; approvals route by policy, not by memory."))

# ---------------------------------------------------------------- ERDs
def erd(i, title, src, entities, note=""):
    return {
        "id": i, "title": title, "folder": "ERD", "source_doc": SRC_DOCS[src],
        "kind": "erd", "entities": entities, "note": note,
    }

def ent(name, fields, rel=None):
    """fields: list of (type, name, key) - key in PK, FK, UK or ''"""
    return {"entity": name, "fields": [(t, nm, k) for t, nm, k in fields], "rel": rel or []}

DIAGRAMS.append(erd("D-ERD-CORE", "Core Kernel ERD - Tenancy, Catalogue, Inventory, Sales, Finance", "erd", [
    ent("businesses", [
        ("bigint", "business_id", "PK"), ("varchar", "legal_name", ""), ("varchar", "slug", "UK"),
        ("varchar", "fiscal_ids_json", ""), ("boolean", "is_active", ""),
    ], [("branches", "||--o{", "hosts"), ("users", "||--o{", "employs")]),
    ent("branches", [
        ("bigint", "branch_id", "PK"), ("bigint", "business_id", "FK"),
        ("varchar", "code", "UK"), ("varchar", "kind", ""),
    ], [("locations", "||--o{", "stock locations")]),
    ent("users", [
        ("bigint", "user_id", "PK"), ("varchar", "identifier", "UK"),
        ("varchar", "password_hash", ""), ("boolean", "is_active", ""),
    ], [("sessions", "||--o{", "opens"), ("devices", "||--o{", "registers")]),
    ent("roles", [
        ("bigint", "role_id", "PK"), ("bigint", "business_id", "FK"),
        ("varchar", "role_code", "UK"), ("json", "permission_map", ""),
    ], [("permissions", "||--o{", "field-level grants")]),
    ent("permissions", [
        ("bigint", "permission_id", "PK"), ("bigint", "role_id", "FK"),
        ("varchar", "scope", ""), ("varchar", "field_set_json", ""),
    ], []),
    ent("products", [
        ("bigint", "product_id", "PK"), ("bigint", "business_id", "FK"),
        ("varchar", "sku", "UK"), ("varchar", "part_no", ""), ("bigint", "category_id", "FK"),
        ("bigint", "brand_id", "FK"), ("bigint", "base_unit_id", "FK"),
        ("boolean", "is_active", ""),
    ], [("barcodes", "||--o{", "identifies"), ("stock_levels", "||--o{", "stocked at"),
        ("sales_invoice_lines", "||--o{", "sold as")]),
    ent("barcodes", [
        ("bigint", "barcode_id", "PK"), ("bigint", "product_id", "FK"),
        ("varchar", "barcode", "UK"), ("int", "pack_size", ""),
    ], []),
    ent("price_lists", [
        ("bigint", "price_id", "PK"), ("bigint", "product_id", "FK"),
        ("varchar", "level", ""), ("decimal", "unit_price", ""), ("date", "effective_from", ""),
    ], []),
    ent("stock_levels", [
        ("bigint", "stock_id", "PK"), ("bigint", "product_id", "FK"),
        ("bigint", "location_id", "FK"), ("decimal", "qty_on_hand", ""),
        ("decimal", "qty_reserved", ""), ("varchar", "lot_no", ""),
    ], [("stock_movements", "||--o{", "journals")]),
    ent("stock_movements", [
        ("bigint", "movement_id", "PK"), ("bigint", "stock_id", "FK"),
        ("varchar", "move_type", ""), ("decimal", "delta", ""),
        ("varchar", "ref_doc_type", ""), ("bigint", "ref_doc_id", "FK"),
        ("varchar", "request_ulid", "UK"),
    ], []),
    ent("locations", [
        ("bigint", "location_id", "PK"), ("varchar", "code", "UK"),
        ("varchar", "logical_kind", ""),
    ], []),
    ent("customers", [
        ("bigint", "customer_id", "PK"), ("bigint", "business_id", "FK"),
        ("varchar", "name", ""), ("varchar", "phone", "UK"), ("varchar", "price_level", ""),
        ("decimal", "credit_limit", ""),
    ], [("customer_demands", "||--o{", "raises"), ("sales_invoices", "||--o{", "buys")]),
    ent("sessions", [
        ("bigint", "session_id", "PK"), ("bigint", "user_id", "FK"),
        ("varchar", "kind", ""), ("timestamp", "expires_at", ""),
    ], []),
    ent("devices", [
        ("bigint", "device_id", "PK"), ("bigint", "user_id", "FK"),
        ("varchar", "device_code", "UK"), ("varchar", "platform", ""),
    ], []),
    ent("customer_demands", [
        ("bigint", "demand_id", "PK"), ("varchar", "doc_no", "UK"),
        ("bigint", "customer_id", "FK"), ("bigint", "product_id", "FK"),
        ("decimal", "qty_required", ""), ("decimal", "qty_delivered", ""),
        ("varchar", "state", ""),
    ], []),
    ent("sales_invoices", [
        ("bigint", "invoice_id", "PK"), ("varchar", "doc_no", "UK"),
        ("bigint", "session_id", "FK"), ("bigint", "customer_id", "FK"),
        ("decimal", "total", ""), ("varchar", "payment_state", ""),
        ("varchar", "fiscal_state", ""), ("varchar", "request_ulid", ""),
    ], [("sales_invoice_lines", "||--o{", "has"), ("payments", "||--o{", "settled by")]),
    ent("sales_invoice_lines", [
        ("bigint", "line_id", "PK"), ("bigint", "invoice_id", "FK"),
        ("bigint", "product_id", "FK"), ("decimal", "qty", ""),
        ("decimal", "unit_price", ""), ("json", "posted_snapshot", ""),
    ], []),
    ent("cash_sessions", [
        ("bigint", "session_id", "PK"), ("bigint", "branch_id", "FK"),
        ("bigint", "user_id", "FK"), ("decimal", "opening_cash", ""),
        ("decimal", "closing_cash", ""), ("varchar", "state", ""),
    ], []),
    ent("payments", [
        ("bigint", "payment_id", "PK"), ("bigint", "invoice_id", "FK"),
        ("varchar", "method", ""), ("decimal", "amount", ""),
        ("varchar", "reference", ""),
    ], []),
    ent("journals", [
        ("bigint", "journal_id", "PK"), ("varchar", "je_no", "UK"),
        ("varchar", "source_type", ""), ("bigint", "source_id", "FK"),
        ("boolean", "balanced", ""), ("boolean", "posted", ""),
    ], [("journal_lines", "||--o{", "has")]),
    ent("journal_lines", [
        ("bigint", "line_id", "PK"), ("bigint", "journal_id", "FK"),
        ("bigint", "account_id", "FK"), ("decimal", "debit", ""), ("decimal", "credit", ""),
    ], []),
], note="Business rules wired in: line snapshots survive price changes; movements point at documents, never users; a journal posts only when balanced; every qty change lands in stock_movements."))

DIAGRAMS.append(erd("D-ERD-PROC", "Procurement + GRN ERD", "erd", [
    ent("suppliers", [
        ("bigint", "supplier_id", "PK"), ("bigint", "business_id", "FK"),
        ("varchar", "name", ""), ("varchar", "phone", "UK"), ("json", "payment_terms", ""),
    ], [("purchase_orders", "||--o{", "receives")]),
    ent("purchase_requisitions", [
        ("bigint", "req_id", "PK"), ("varchar", "doc_no", "UK"),
        ("bigint", "demand_id", "FK"), ("varchar", "state", ""),
    ], [("purchase_orders", "||--o{", "converted to")]),
    ent("purchase_orders", [
        ("bigint", "po_id", "PK"), ("varchar", "doc_no", "UK"),
        ("bigint", "supplier_id", "FK"), ("varchar", "state", ""),
        ("varchar", "request_ulid", ""),
    ], [("purchase_order_lines", "||--o{", "has"), ("goods_receipts", "||--o{", "fulfilled by")]),
    ent("purchase_order_lines", [
        ("bigint", "line_id", "PK"), ("bigint", "po_id", "FK"),
        ("bigint", "product_id", "FK"), ("decimal", "qty_ordered", ""),
        ("decimal", "qty_received", ""),
    ], []),
    ent("gate_entries", [
        ("bigint", "ge_id", "PK"), ("varchar", "doc_no", "UK"),
        ("bigint", "po_id", "FK"), ("timestamp", "entered_at", ""),
    ], [("goods_receipts", "||--o{", "stages into")]),
    ent("goods_receipts", [
        ("bigint", "grn_id", "PK"), ("varchar", "doc_no", "UK"),
        ("bigint", "po_id", "FK"), ("varchar", "stage", ""),
        ("varchar", "state", ""),
    ], [("goods_receipt_lines", "||--o{", "has"), ("supplier_invoices", "||--o{", "matched by")]),
    ent("goods_receipt_lines", [
        ("bigint", "grn_line_id", "PK"), ("bigint", "grn_id", "FK"),
        ("bigint", "product_id", "FK"), ("decimal", "qty_accepted", ""),
        ("decimal", "qty_damaged", ""), ("decimal", "qty_short", ""),
    ], []),
    ent("supplier_invoices", [
        ("bigint", "si_id", "PK"), ("varchar", "doc_no", "UK"),
        ("bigint", "grn_id", "FK"), ("decimal", "total", ""),
        ("varchar", "match_state", ""),
    ], []),
    ent("landed_costs", [
        ("bigint", "lc_id", "PK"), ("bigint", "grn_id", "FK"),
        ("varchar", "component", ""), ("decimal", "amount", ""),
    ], []),
], note="PO != GRN != Inventory != Supplier Invoice (D-101); damaged units route to QUARANTINE_DAMAGED, shortfalls keep the PO in PARTIAL_GRN."))

DIAGRAMS.append(erd("D-ERD-SYNC", "Sync, Quarantine + Webhooks ERD", "erd", [
    ent("devices", [
        ("bigint", "device_id", "PK"), ("varchar", "device_code", "UK"),
        ("varchar", "tier", ""), ("bigint", "user_id", "FK"),
        ("bigint", "writer_epoch", ""),
    ], [("idempotency_keys", "||--o{", "guards replays"), ("sync_change_feed", "||--o{", "pulls")]),
    ent("idempotency_keys", [
        ("varchar", "key", "PK"), ("bigint", "device_id", "FK"),
        ("json", "stored_response", ""), ("timestamp", "created_at", ""),
    ], []),
    ent("sync_change_feed", [
        ("bigint", "change_id", "PK"), ("bigint", "business_id", "FK"),
        ("varchar", "entity", ""), ("bigint", "entity_id", ""),
        ("bigint", "epoch", ""), ("json", "payload", ""),
    ], [("sync_tombstones", "||--o{", "retires into")]),
    ent("sync_tombstones", [
        ("bigint", "tombstone_id", "PK"), ("varchar", "entity", ""),
        ("bigint", "entity_id", ""), ("timestamp", "deleted_at", ""),
    ], []),
    ent("sync_shared_keys", [
        ("bigint", "key_id", "PK"), ("varchar", "scope", ""),
        ("json", "secret_blob", ""),
    ], []),
    ent("quarantine_disputes", [
        ("bigint", "dispute_id", "PK"), ("varchar", "entity_class", ""),
        ("json", "node_a_claim", ""), ("json", "node_b_claim", ""),
        ("varchar", "state", ""), ("bigint", "resolved_by", "FK"),
    ], []),
    ent("webhook_endpoints", [
        ("bigint", "endpoint_id", "PK"), ("bigint", "business_id", "FK"),
        ("varchar", "url", ""), ("json", "event_types", ""), ("varchar", "secret", ""),
    ], [("webhook_deliveries", "||--o{", "produces")]),
    ent("webhook_deliveries", [
        ("bigint", "delivery_id", "PK"), ("bigint", "endpoint_id", "FK"),
        ("varchar", "event_type", ""), ("varchar", "state", ""),
        ("int", "attempts", ""),
    ], []),
], note="HTTP 423 + quarantine is a data structure, not a code habit: disputes carry both node claims verbatim for the managerial dashboard (ADOPT-02)."))

DIAGRAMS.append(g("D-ERD-DOMAINMAP", "24-Domain Ownership Map (179 tables)", "ERD", "ddd", "LR",
    [n(f"dm{i}", dd["domain"], C_DATA) for i, dd in enumerate(_DOMAINS_JSON)],
    [
        e("dm0", "dm1", "brand / category FKs"), e("dm1", "dm2", "price resolution"),
        e("dm2", "dm5", "cart pricing"), e("dm4", "dm3", "GRN posts movements"),
        e("dm5", "dm3", "sales post movements"), e("dm5", "dm6", "credit exposure"),
        e("dm6", "dm7", "messaging consent"), e("dm5", "dm7", "payment events"),
        e("dm12", "dm5", "channel orders in", True), e("dm16", "dm5", "workflow instances", True),
        e("dm11", "dm3", "AI reorder suggestions", True), e("dm13", "dm3", "change feed mirrors", True),
    ],
    note="Generated from ARTIFACT-05A Part A. Heading says 23 domains, the table lists 24 rows - logged in the alignment register as DRIFT-DOM-01."))

# ---------------------------------------------------------------- sequences
def seq(i, title, src, participants, messages, note=""):
    return {
        "id": i, "title": title, "folder": "Sequence-Diagrams", "source_doc": SRC_DOCS[src],
        "kind": "sequence", "participants": participants, "messages": messages, "note": note,
    }

DIAGRAMS.append(seq("D-SEQ-SALE-SYNC", "Offline Sale -> Sync -> Quarantine Resolution", "sync",
    ["POS", "DeviceDB", "API", "Quarantine", "Manager", "Ledger"],
    [
        ("POS", "DeviceDB", "Write sale locally - source of record", False),
        ("DeviceDB", "POS", "Provisional receipt printed", True),
        ("DeviceDB", "API", "POST batch (local-sales first, Idempotency-Key)", False),
        ("API", "API", "Validate + classify entity classes", False),
        ("API", "Ledger", "Post clean lines (change feed + outbox)", False),
        ("API", "DeviceDB", "423 Locked - stock qty conflict on SKU-1024", True),
        ("API", "Quarantine", "Park dispute: node A field claim vs node B counter claim", False),
        ("Quarantine", "Manager", "Dispute dashboard alert", False),
        ("Manager", "Quarantine", "Decide: honour counter sale + back-order field line", False),
        ("Quarantine", "API", "Resolution applied + audit row", False),
        ("API", "DeviceDB", "Change feed delta - device converges", True),
    ],
    note="ADOPT-02: high-risk fields never LWW; the manager sees both claims with evidence before anything posts."))

DIAGRAMS.append(seq("D-SEQ-GRN", "GRN 8-Stage Posting with ULID Trace", "prod",
    ["Vendor", "Gate", "Receiver", "QC", "API", "Stock", "Supervisor"],
    [
        ("Vendor", "Gate", "Arrives with PO papers - gate entry #GE-1001", False),
        ("Gate", "API", "GE created (ULID minted at gateway)", False),
        ("Gate", "Receiver", "Bay staging", False),
        ("Receiver", "API", "PO match check", False),
        ("Receiver", "QC", "Physical count + discrepancy record", False),
        ("QC", "API", "GRN draft #GRN-1001 (accepted 96, damaged 4)", False),
        ("API", "Supervisor", "Approval request", False),
        ("Supervisor", "API", "Approve + post", False),
        ("API", "Stock", "Accepted to available; damaged to QUARANTINE_DAMAGED", False),
        ("API", "Stock", "Bin putaway task", False),
        ("Stock", "Supervisor", "Trace: one ULID shows all 8 stages", True),
    ],
    note="Same ULID on gate entry, GRN, movements and journal: searching one ID in logs shows the whole receipt lifecycle (ADOPT-01)."))

DIAGRAMS.append(seq("D-SEQ-BREAKGLASS", "Break-Glass Override with Immutable Owner Alert", "sec",
    ["Cashier", "System", "Manager", "OwnerDash", "Audit"],
    [
        ("Cashier", "System", "Attempt: view margin to negotiate VIP discount", False),
        ("System", "Cashier", "403 field_denied - break-glass offered (declared trigger)", True),
        ("Cashier", "Manager", "Escalation ping - VIP waiting > 30 min", False),
        ("Manager", "System", "Step-up auth: PIN + biometric, reason recorded", False),
        ("System", "Manager", "Temporary scope: margin view, 15 min, single customer", False),
        ("System", "Cashier", "Margin visible - discount negotiated", False),
        ("System", "OwnerDash", "Immutable red-flag alert: who / when / why / what", False),
        ("System", "Audit", "Append-only break-glass row + banner", False),
        ("OwnerDash", "Audit", "Post-incident review", True),
    ],
    note="ADOPT-03: the alert is non-dismissable and synchronous with the grant - accountability is never batched or delayed."))

DIAGRAMS.append(seq("D-SEQ-WEBHOOK", "Inbound Webhook -> Quarantine (never direct DB)", "webhooks",
    ["Channel", "Endpoint", "Verifier", "Queue", "Worker", "DB"],
    [
        ("Channel", "Endpoint", "POST webhook + signature", False),
        ("Endpoint", "Verifier", "HMAC verify + timestamp window", False),
        ("Verifier", "Endpoint", "400 invalid signature - reject, log source", True),
        ("Verifier", "Queue", "Raw event persisted - idempotent key", False),
        ("Queue", "Worker", "Async pickup", False),
        ("Worker", "DB", "Mapped write through domain service only", False),
        ("Worker", "DB", "Unmappable event -> quarantine row for review", False),
        ("DB", "Worker", "Dead-letter after retry budget", True),
    ],
    note="Webhooks never write direct to DB; the domain service path keeps stock, ledger and audit invariants intact."))

DIAGRAMS.append(seq("D-SEQ-SAGA", "Saga Compensation - GRN Success, Inventory Failure", "prod",
    ["Purchasing", "API", "Saga", "Inventory", "OpsDash"],
    [
        ("Purchasing", "API", "Stage 7: post GRN (same transaction: GRN row + saga step row)", False),
        ("API", "Saga", "Step A marked done; step B queued", False),
        ("Saga", "Inventory", "Apply inventory update (event bus consumer)", False),
        ("Inventory", "Saga", "500 service error after retries", True),
        ("Saga", "Saga", "State = compensating; run compensating action", False),
        ("Saga", "Purchasing", "GRN reverted to PENDING_SYNC - held, never posted", False),
        ("Saga", "Inventory", "Retry under SELECT ... FOR UPDATE row lock", False),
        ("Inventory", "Saga", "Step B done", False),
        ("Saga", "Purchasing", "Replay stage 7 posting (idempotent)", False),
        ("Saga", "OpsDash", "Saga completed; full ULID trace visible", False),
    ],
    note="ADOPT-05: the saga owns cross-module consistency; ULID + saga rows make every partial failure visible and reversible."))

# ---------------------------------------------------------------- journeys
def jrn(i, title, src, sections, note=""):
    return {
        "id": i, "title": title, "folder": "User-Journeys", "source_doc": SRC_DOCS[src],
        "kind": "journey", "sections": sections, "note": note,
    }

DIAGRAMS.append(jrn("D-UJ-CASHIER", "Cashier Day Journey", "journeys", [
    ("Opening", [
        ("Open shift session (SCR-CASH)", 5, "Cashier"),
        ("Count opening float + verify", 4, "Cashier"),
    ]),
    ("Selling", [
        ("Scan-driven sale (SCR-POS)", 5, "Cashier"),
        ("Resolve ambiguous barcode in chooser", 3, "Cashier"),
        ("Pick customer + check credit", 4, "Cashier"),
        ("Hold bill for waiting customer", 4, "Cashier"),
    ]),
    ("Closing", [
        ("Split payment + receipt", 5, "Cashier"),
        ("Offline sale mode during outage", 3, "Cashier"),
        ("EOD Z-report + cash declare", 4, "Cashier"),
    ]),
], note="Scores are friction ratings (5 = effortless). Every task maps to a screen in the Screen-Catalog."))

DIAGRAMS.append(jrn("D-UJ-PROCUREMENT", "Procurement Officer Journey", "journeys", [
    ("Demand intake", [
        ("Review open customer demands (#CD)", 4, "Purchaser"),
        ("Raise purchase requisition (#PR)", 4, "Purchaser"),
    ]),
    ("Ordering", [
        ("Compare suppliers (SCR-SUP-COMPARE)", 4, "Purchaser"),
        ("Release PO (#PO)", 5, "Purchaser"),
    ]),
    ("Receiving", [
        ("Track gate entry (#GE)", 4, "Purchaser"),
        ("Review GRN discrepancies", 3, "Purchaser"),
        ("Match supplier invoice", 3, "Purchaser"),
    ]),
], note="Covers the demand-to-PO-to-GRN chain (D-WF-DEMAND, D-WF-GRN, D-SEQ-GRN)."))

DIAGRAMS.append(jrn("D-UJ-VAN", "Van Salesman Journey", "journeys", [
    ("Morning", [
        ("Sign custody handover (#SIV + #GP)", 4, "Van Salesman"),
        ("Load verify by bin", 4, "Van Salesman"),
    ]),
    ("Route", [
        ("Sell offline at shop stops", 5, "Van Salesman"),
        ("Collect payments offline", 4, "Van Salesman"),
        ("Capture customer returns", 4, "Van Salesman"),
    ]),
    ("Evening", [
        ("Return unsold stock intake", 3, "Van Salesman"),
        ("EOD reconciliation vs formula", 3, "Van Salesman"),
        ("Sign variance report", 3, "Van Salesman"),
    ]),
], note="Mirrors D-WF-VAN; any variance is an explicit supervisor sign-off, never a silent adjustment."))

DIAGRAMS.append(jrn("D-UJ-OWNER", "Owner Oversight Journey", "journeys", [
    ("Morning", [
        ("KPI dashboard review (SCR-DASH)", 5, "Owner"),
        ("Approval queue triage", 4, "Owner"),
    ]),
    ("Exceptions", [
        ("Resolve quarantined sync disputes", 3, "Owner"),
        ("Review break-glass red flags", 3, "Owner"),
        ("Drill into ULID transaction trace", 4, "Owner"),
    ]),
    ("Evening", [
        ("Scheduled report review", 4, "Owner"),
        ("Tenant / branch health check", 4, "Owner"),
    ]),
], note="Owner interventions concentrate in the three exception queues: demands, conflicts, break-glass."))

