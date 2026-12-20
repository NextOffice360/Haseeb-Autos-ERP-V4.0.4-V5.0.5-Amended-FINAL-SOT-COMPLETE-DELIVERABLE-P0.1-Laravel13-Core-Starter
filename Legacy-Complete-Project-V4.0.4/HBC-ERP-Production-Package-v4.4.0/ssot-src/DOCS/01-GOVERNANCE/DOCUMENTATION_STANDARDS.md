# Enterprise Documentation Standards & Repository Hygiene Policy

Document ID: GOV-004
Version: 3.6.0
Status: Approved & Enforced
Owner: Product Governance
Created: 2026-11-15
Last Updated: 2026-11-15
Last Modified By: Enterprise Architecture & Governance Engine
Category: 01-GOVERNANCE
Source of Truth: Documentation Governance & Repository Structure Standardization Directive (`Rules 1–11`)
Related Documents: `DOCS/00-INDEX/MASTER_PROJECT_KNOWLEDGE_BASE.md`, `DOCS/00-INDEX/DOCUMENT_REGISTRY.md`, `DOCS/03-ADR/ADR-007.md`

---

## 1. Rule 1: Zero Unapproved Documentation in Project Root (`/`)

No new or ad-hoc markdown documentation files (`AUDIT_REPORT.md`, `ARCHITECTURE_REVIEW.md`, `FEATURE_ANALYSIS.md`, `GAP_REPORT.md`, `IMPLEMENTATION_STATUS.md`, `ROUTING_AUDIT.md`, `SOT_ALIGNMENT.md`, `TODO.md`, `WORKLOG.md`, etc.) may be created in the repository root (`/`).

All project documentation must reside inside the structured `DOCS/` hierarchy (`DOCS/00-INDEX/` through `DOCS/09-AUDITS/`) or the authoritative `/PRDs/FINAL-UPDATED-PRDs/` directory.

---

## 2. Rule 2: Standardized 10-Pillar Directory Architecture

All maintained documentation must be placed in its designated domain folder under `DOCS/`:

- **`DOCS/00-INDEX/`** — `MASTER_PROJECT_KNOWLEDGE_BASE.md`, `README.md`, `DOCUMENT_REGISTRY.md`, `DOCUMENT_MAP.md`
- **`DOCS/01-GOVERNANCE/`** — `PRODUCT_VISION_AND_PLATFORM_PRINCIPLES.md`, `PROJECT_GOVERNANCE.md`, `REQUIREMENTS_GOVERNANCE.md`, `DOCUMENTATION_STANDARDS.md`, `SHOP_SURFACE_BOUNDARIES.md`
- **`DOCS/03-ADR/`** — `ADR_INDEX.md`, `ADR-001.md` through `ADR-007.md`
- **`DOCS/04-REQUIREMENTS/`** — `REQUIREMENTS_MASTER.md`, `FEATURE_REGISTRY.md`, `ENHANCEMENT_REGISTRY.md`, `REQUIREMENTS_TRACEABILITY.md`, `GAP_ANALYSIS.md`
- **`DOCS/05-IMPLEMENTATION/`** — `PROJECT_IMPLEMENTATION_TRACKER.md`, `IMPLEMENTATION_STATUS.md`, `MODULE_COMPLETION_MATRIX.md`, `RELEASE_READINESS.md`
- **`DOCS/06-WORKLOGS/`** — `WORKLOG.md`, `CHANGELOG.md`, `DECISION_LOG.md`, `MILESTONE_HISTORY.md`
- **`DOCS/07-UX-UI/`** — `UI_UX_DECISION_LOG.md`, `WORKFLOW_DECISION_LOG.md`, `SCREEN_AUDITS.md`, `DESIGN_PRINCIPLES.md`, `MOBILE_PWA_STRATEGY.md`
- **`DOCS/08-PRODUCT/`** — `PRODUCT_ROADMAP.md`, `PLATFORM_CAPABILITIES.md`, `FUTURE_FEATURE_BACKLOG.md`
- **`DOCS/09-AUDITS/`** — `SOT_ALIGNMENT_AUDIT.md`, `ARCHITECTURE_AUDIT.md`, `ROUTING_AUDIT.md`, `MULTITENANCY_AUDIT.md`, `PRODUCTION_READINESS_AUDIT.md`

---

## 3. Rules 3, 4 & 9: Consolidation, Provenance Preservation & Archival

1. **Consolidate Duplicates (`Rule 3`):** Overlapping audits, trackers, and compliance reports must be merged into their authoritative master document rather than spawning parallel files.
2. **Preserve 100% Traceability Provenance (`Rule 4`):** Every merged or migrated document must include a **Traceability Provenance** block recording:
   ```markdown
   - **Source:** ...
   - **Previous File:** ...
   - **Date:** ...
   - **Version:** ...
   - **Merged Into:** ...
   ```

---

## 4. Rules 5 & 6: Mandatory Metadata Header & Revision History Template

Every maintained document in `DOCS/00-INDEX/` through `DOCS/09-AUDITS/` must begin with the standardized **Rule 5 Metadata Header**:

```markdown
# Document Title

Document ID: <CATEGORY>-<NUMBER>
Version: <SEMVER>
Status: <Approved | Active | Superseded>
Owner: <Role / Team>
Created: YYYY-MM-DD
Last Updated: YYYY-MM-DD
Last Modified By: <Author / Engine>
Category: <00-INDEX .. 09-AUDITS>
Source of Truth: <SOT PRD Reference>
Related Documents: <Comma-separated paths>
```

And every maintained document must conclude with the **Rule 6 Mandatory Change History** table:

```markdown
## Revision History

| Date | Version | Change |
|--------|--------|--------|
| YYYY-MM-DD | X.Y.Z | Summary of modification |
```

---

## Revision History

| Date | Version | Change |
|--------|--------|--------|
| 2026-11-15 | 3.6.0 | Created `DOCS/01-GOVERNANCE/DOCUMENTATION_STANDARDS.md` codifying Rules 1–11. |
