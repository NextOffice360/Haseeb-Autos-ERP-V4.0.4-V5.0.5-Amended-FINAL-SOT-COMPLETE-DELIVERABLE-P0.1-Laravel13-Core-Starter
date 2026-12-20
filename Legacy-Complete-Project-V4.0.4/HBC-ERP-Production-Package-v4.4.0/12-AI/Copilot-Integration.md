# Document Metadata
Document ID: DOC-AI-003
Title: Copilot Integration
Category: 12-AI / Copilot
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-AI-001, DOC-UX-001

---
# Copilot Integration

## 1. In-product assistant

The AI entry in the shell opens the assistant panel: conversations with history
(`/ai/assistant/conversations`), messages with context (`/ai/assistant/messages`),
and `POST /assistant/ask` for quick questions. The assistant sees only the minimum authorized
context for the record in focus; answers cite the platform's own registries (screens,
endpoints, events) before guessing; and every suggested action is a proposal that follows the
staged-approval grammar.

## 2. Voice (VCE)

Sixteen VCE surfaces serve hands-busy operations: voice demand capture at the counter and on
routes, voice lookup, voice collection notes. Urdu intent parsing runs through the same
governor (local where possible), shows the parsed intent as a confirm step, and never writes
without that confirmation - trust is the product.

## 3. IDE copilots

Developer-facing copilots (IDE extensions, MCP clients per `MCP-Architecture.md`) consume the
same registries so that generated code respects the boundary law and naming conventions
instead of inventing parallel patterns. Generated migrations/specs cite document IDs, and
anything the copilot writes goes through normal review.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
