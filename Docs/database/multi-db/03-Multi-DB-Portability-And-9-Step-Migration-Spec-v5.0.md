# 03 — Multi-DB Portability Matrix, Schema Intelligence & 9-Step Migration Engine Spec

## 1. Supported Database Engines & Exact Capability Matrix

| Engine | Core ACID GL & Inventory | Native Vector RAG | CI Gate Status | Best Deployment Use Case |
| :--- | :---: | :---: | :---: | :--- |
| **MariaDB 11.8 LTS** | **Primary Production** | **Built-in Native `VECTOR(N)` HNSW** | Mandatory CI | Default Profile 1/2/3 — zero extra vector DB needed |
| **MySQL 8.4 LTS** | **Fully Supported** | External Adapter (Qdrant/OpenSearch) | Mandatory CI | Existing MySQL enterprise hosts |
| **PostgreSQL 16+** | **Fully Supported** | Built-in `pgvector` HNSW Extension | Mandatory CI | Enterprise SaaS / Cloud-native deployments |
| **Microsoft SQL Server** | **Supported (Adapter / .NET)** | SQL Server 2025 Native Vector / External | Adapter Suite | Corporate Windows / ASP.NET Core / Legacy Candela migrations |
| **MongoDB (Replica Set)** | **NO (Document/Analytics Only)** | Atlas Vector / Local | Document Suite | Audit archive, AI chat cache, KB docs, dynamic attributes, telemetry |

---

## 2. 9-Step Admin-Approved Controlled Database Migration Engine (Zero Silent Switches)

Accessible inside **Super Ghost / Owner DB Studio (`/platform/databases/migrate`)**:
1. **Step 1 — Connection & Version Probe:** Connect source + destination DBs, detect engine versions, charsets, collations, and vector capability.
2. **Step 2 — Full Schema Analysis:** Discover all tables, columns, FKs, composite unique keys, and indexes on source.
3. **Step 3 — Cross-Engine Type Mapping:** Generate deterministic portable type map (e.g., `JSON -> JSONB` on PostgreSQL, `BIGINT UNSIGNED -> BIGINT` with check constraint, `VECTOR(1024)` mapping).
4. **Step 4 — Non-Destructive DDL Generation:** Render reviewable SQL DDL for destination with dry-run validation.
5. **Step 5 — Chunked Idempotent Data Migration:** Copy rows in resumable ULID-ordered batches with live progress inside the Background Task Tray (zero downtime during initial bulk copy + delta catch-up).
6. **Step 6 — Mathematical Integrity Verification:** Verify exact row counts, primary key ranges, SHA-256 sample checksums, FK graph validity, and **Trial Balance (`SUM(debit) == SUM(credit)`)** + **Inventory Valuation totals** match 100%.
7. **Step 7 — Incompatibility & Warning Report:** Explicitly surface any dialect limitation (e.g., MySQL 8.4 lacks native open-source vector index -> prompts selecting Qdrant adapter).
8. **Step 8 — Automated Rollback & Recovery Plan:** Snapshot pre-cutover connection state and verify instant fallback route if post-cutover health probe fails.
9. **Step 9 — Explicit Owner Approval & Cutover:** Destination database NEVER becomes active until Owner enters Step-Up Auth / Passkey and clicks **Approve & Activate Destination Connection**.
