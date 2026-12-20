# Document Metadata
Document ID: DOC-AI-002
Title: MCP Architecture
Category: 12-AI / MCP
Owner: Product Governance / Enterprise Architecture
Status: Active
Version: 4.1.0
Created Date: 2026-12-11
Last Updated: 2026-12-11
Related Documents: DOC-AI-001, DOC-SDK-001

---
# MCP Architecture

## 1. Purpose

An MCP (Model Context Protocol) server exposes ERP capabilities to coding/research assistants
so documentation, reverse-engineering and test tooling can work **with** the platform instead
of around it. The server is read-mostly by design: tools expose registries (screens,
endpoints, events, tables, decisions), blueprint retrieval, browser/file access for doc
workflows, and OCR for legacy screen capture - the same surfaces this suite documents.

## 2. Tool surface (planned v1)

| Tool | Capability | Guard |
| --- | --- | --- |
| `registry.read` | screens/endpoints/events/tables/decisions by ID | read-only, tenant-scoped |
| `blueprint.get` | diagram sources (mermaid/drawio) from /15-DIAGRAMS | read-only |
| `doc.search` | full-suite semantic + exact search | read-only |
| `browser.*` | page fetch/snapshot for doc verification | egress allow-list |
| `fs.workspace` | workspace file read/write under sandbox | path-jailed |
| `ocr.image` | legacy screen text extraction | budget-capped |

Write-shaped tools (if ever added) must ride the same approval events as agents - MCP does
not open a second, unaudited door into the platform.

## 3. Security

The MCP server authenticates as a scoped API client (`/api-clients`), inherits field-level
policy masking, and logs every tool call with the propagated ULID. It never receives
credentials of human users and never bypasses the module boundary.

### No-information-loss rule

Nothing from the source corpora is deleted, discarded, omitted or summarized away.
Duplicates are **merged** into one authoritative section; conflicts are **reconciled** and the
losing variant is preserved verbatim in the alignment register; every registry row from the
`v3.2-SOT` and `v3.3.5-SOT` baselines is carried into the catalogs of this suite. The complete
prior package is shipped unmodified in `/99-SOURCE-ARCHIVE/`. Consolidation reduces clutter,
never knowledge.
