# Skill: Add or Modify a Screen

Use for any UI surface. The Screen-Catalog block IS the implementation contract.

1. **Read the block** for the screen in `pkg/02-PRODUCT/Screen-Catalog.md` (195 blocks;
   format: Identity / Platform / Purpose / Business objective / User roles / Permissions /
   Navigation / **Must-contain** / Endpoints / Events / States). A screen is not a page -
   it is the acceptance contract.
2. **Implement exactly the must-contain list.** Every element it names must exist; every
   **empty / loading / error** state must be designed, not defaulted. Content beyond the
   block needs a catalog amendment.
3. **Wire the named endpoints only** (from Endpoint-Catalog) with the named events. New
   endpoints => `ai/skills/add-endpoint`.
4. **Respect permissions server-side:** the UI hides what the role cannot see, but the API
   enforces it (PRD-AUTH-003/004) - never rely on UI hiding as the control.
5. **Offline surfaces** (POS, field app): follow `ai/rules/40-sync-offline.md` - durable
   outbox before acknowledgement, provisional receipts, cached credit rules.
6. **New screen:** take the next SCR number, write the full block (all sections), register
   the amendment + traceability row. The catalog target is additive (195 + amendment
   screens; XC-08 - new capability adds screens, never renumbers).
