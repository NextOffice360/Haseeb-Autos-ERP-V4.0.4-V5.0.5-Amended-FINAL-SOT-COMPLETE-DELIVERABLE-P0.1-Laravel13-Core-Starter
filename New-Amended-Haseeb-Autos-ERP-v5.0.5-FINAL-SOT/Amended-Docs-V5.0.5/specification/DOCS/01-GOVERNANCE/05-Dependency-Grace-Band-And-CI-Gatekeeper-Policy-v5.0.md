# 05 — Dependency Grace-Band & Smart CI Gatekeeper Policy (`AM-61`, `v5.0.5-FINAL-SOT`)

> **Document ID:** `DOC-GOV-019` · **Amendment:** `AM-61` · **Version:** `5.0.5-FINAL-SOT` · **Date:** December 19, 2026  
> **Status:** Authoritative & Ratified (Amends rigid patch-pinning wording in `PRD-02 §0.10`, `PRD-03 §0.11`, `PRD-04 §0.6`, and `Tech-Stack-Research-Briefs R-11` without deleting baseline text)  
> **Goal:** Make CI a **smart, supply-chain-safe gatekeeper** — eliminating dependency bureaucracy on non-breaking Minor/Patch/Security updates while preserving deterministic lockfiles and strict manual review on breaking Major upgrades.

---

## 1. SemVer Grace-Band Manifest Rules (`composer.json` & `package.json`)

| Dependency Class | Mandatory Constraint Format | Exact SemVer Meaning | Why This Beats Rigid Pins & Bare Ranges |
| :--- | :--- | :--- | :--- |
| **Stable Packages (`>= 1.0.0`)** | **Caret Grace Band `^X.Y.Z`** (e.g., `^13.0`, `^19.0.0`, `^4.3.5`, `^9.3.1`) | `>= X.Y.Z  < (X+1).0.0` | Allows all non-breaking **Patch** & **Minor** updates automatically, prevents accidental downgrade below tested security floor `X.Y.Z`, and blocks breaking **Major** upgrades. |
| **Pre-1.0 Packages (`0.Y.Z`)** | **Caret Minor Band `^0.Y`** (e.g., `dedoc/scramble: ^0.13`) | `>= 0.Y.0  < 0.(Y+1).0` | Per SemVer, `0.x` minor releases may introduce breaking changes; patches (`0.13.x`) pass automatically while `0.14.0` routes to manual review. |
| **BANNED Constraints** | Bare exact pins (`"9.3.1"`, `"4.3.5"`), tilde pins on `>=1.0` (`"~4.3.5"`), or unbounded wildcards (`"*"`, `"latest"`, `">=4.0.0"`) | Rejected by CI (`lint:deps`) | Eliminates productivity-killing patch lock failures AND blocks unguarded major jumps. |

### Lockfiles Stay Committed (Deterministic Production Security)
* **`composer.lock`** and **`pnpm-lock.yaml`** MUST remain committed to Git and used in production builds (`composer install --no-dev` / `pnpm install --frozen-lockfile`).
* Developers NEVER wait days for Architecture Board approvals on minor/patch releases because **Automated PRs + Green CI Auto-Merge** update the lockfiles safely and continuously.

---

## 2. Three-Tier Automated CI Gatekeeper Decision Matrix

| Tier | Update Type | Supply-Chain Soak Window | CI Automation Behavior |
| :---: | :--- | :---: | :--- |
| **Tier A — Auto-Merge (Zero Bureaucracy)** | Security Advisories / CVEs (`0 days`) · Non-breaking **Patch (`x.y.Z`)** & **Minor (`x.Y.z`)** updates for stable `>=1.0` deps | **0 days** (CVEs) / **3 days (72h)** for routine updates *(defeats freshly hijacked packages!)* | Automated PR opens -> Full CI suite runs (Lint, `lint:deps`, Security Audit, Migrations, Tenant Scope, Pest 4 Arch, Deptrac, OpenAPI Export, 3-Engine SQL Matrix, + Frontend Vitest/Playwright/WCAG once P1 lands) -> **Auto-merges on 100% GREEN!** |
| **Tier B — Watch-Group Review** | Pre-1.0 minors (`0.13 -> 0.14`), Vite 8 Rolldown peer plugins (`@tailwindcss/vite`, `vite-plugin-pwa`), Capacitor breaking-minor watch (`8.x`), GitHub Actions majors | **3 days (72h)** | Grouped into one clean weekly PR labeled `needs-peer-review`; requires 1 engineer approval + green CI. |
| **Tier C — Architecture Gate (Manual)** | **Major upgrades (`X.0.0`)** (Laravel 14, React 20, Tailwind 5, TanStack Table v10), Runtime majors, or **adding a brand-new dependency** | Manual phase | Blocked from auto-merge (`needs-arch-review` label); requires explicit review, `LICENSE_AUDIT_GATE` check (MIT / Apache-2.0 / BSD / ISC only), and regression verification. |

---

## 3. Range-Based Runtime & Database Engine Parity (Replaces Exact-Patch Rigidity)

CI environment parity checks enforce **Minimum Tested Floor + Compatible Major/Minor Family** rather than failing on harmless host patch updates:

| Runtime / Engine | Compatible Grace Band | Release Blocker Condition |
| :--- | :--- | :--- |
| **PHP Runtime** | `>= 8.4.0 < 8.6.0` (`^8.4`) | Missing required extensions (`bcmath`, `intl`, `mbstring`, `pdo_mysql`, `pdo_pgsql`) or `< 8.4` |
| **Node.js / pnpm** | Node `>= 22.0.0 < 25.0.0` · pnpm `^10.0` | Unsupported LTS major |
| **MariaDB (Profile 1 Shared)** | `>= 10.11.0` | Downgrade below `10.11` |
| **MariaDB (Profile 2/3 Vector Primary)** | `>= 11.8.0` | Missing native `VECTOR` / `HNSW` support |
| **MySQL Portability Leg** | `>= 8.4.0 < 9.0.0` | Migration/test failure |
| **PostgreSQL Portability Leg** | `>= 16.0 < 18.0` | Migration/test failure or `sslmode` downgrade in prod |

---

## 4. Automation Tooling Included in Repository

* **Primary (Recommended): `.github/renovate.json`** — Full Grace-Band support across Composer, pnpm workspaces, Docker, and GitHub Actions with `minimumReleaseAge: "3 days"`, immediate security updates, grouped minor/patch auto-merge, and explicit Major/Peer-Plugin manual holds.
* **GitHub-Native Companion: `.github/dependabot.yml`** — Zero-setup GitHub-native alternative (enable **either** Renovate **or** Dependabot in repo settings so duplicate PRs are not opened).
* **Safe Bot Auto-Merge Workflow: `.github/workflows/auto-merge-grace-band.yml`** — Strictly limited to verified bot PRs carrying safe minor/patch labels (never auto-merges Major updates) and waits for GitHub branch protection to confirm ALL required CI gates pass before merging.
* **Automated CI Constraint Linter: `tools/scripts/lint-dependency-grace-bands.php`** — Enforces Caret Grace Bands across `composer.json` and `package.json` on every PR (`composer lint:deps`).
