# Document Metadata
Document ID: DOC-AI-001
Title: AI Agent Framework
Category: 12-AI / Agents
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-AI-002, DOC-AI-003, DOC-API-003

---
# AI Agent Framework

## 1. Governance

Agents are registered workers with scoped tools, budgets and audit; they may **propose**,
never silently write. A write-shaped proposal raises `ai.approval.requested`, lands in the
approval surface, and applies only through the confirm endpoint (`ai.approval.decided`).
Every run records tokens, cost (PKR), tool calls and the originating ULID; `/agents/audit`
and usage endpoints make spend and behavior inspectable per tenant.

## 2. Staged proposals in surfaces

The human-in-the-loop pattern is user-facing: `ContextualAiModal` runs
Generate -> Preview -> Edit -> Compare -> Approve -> Apply with minimum-authorized record
context and server-side isolation. Interactive BI follows the same philosophy - charts
explain themselves (stacked telemetry, ranked tooltips, table fallback per D-83) instead of
auto-narrating conclusions.

## 3. Hybrid runtime

The device-probe governor (`navigator.gpu` + RAM) picks the runtime: local WebLLM/Ollama on
high-tier devices for OCR and bulk analysis; silent cloud fallback on low-tier (<4GB) through
the AI connector; battery <20% suspends OCR/bulk AI while POS core continues. Provider
configuration (`/ai/providers`, test endpoint) is tenant-level with cost caps per day/month.

## 4. Agent register (15)

The AGT register spans: catalogue enrichment (descriptions, translation, fitment cleanup),
demand prediction inputs, reorder suggestions, price-anomaly review, document OCR and
matching pre-fill, message drafting (consent-checked), support triage, analytics narration
(previews only), reconciliation assistant (bank rec proposals), fiscal error explanations,
van settlement variance explanation, plugin marketplace review assistance, data-quality
scanner (needs_review tagging - never auto-fix, per the 133-row wholesale>retail hygiene
finding), voice intent parsing (VCE), and knowledge-base Q&A over the ERP corpus. Each agent
row carries its tools, budget cap, approval class and audit surface.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
