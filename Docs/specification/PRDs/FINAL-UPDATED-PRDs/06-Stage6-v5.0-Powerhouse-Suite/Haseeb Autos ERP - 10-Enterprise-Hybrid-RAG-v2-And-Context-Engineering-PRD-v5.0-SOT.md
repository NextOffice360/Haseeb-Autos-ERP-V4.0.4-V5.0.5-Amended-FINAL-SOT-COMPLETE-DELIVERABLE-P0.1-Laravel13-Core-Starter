# Haseeb Autos ERP — Enterprise Hybrid RAG v2.0 & Context Engineering PRD

> **Version:** `5.0.0-FINAL-SOT` · **Stage-6 Supplement 10** · **Status: OWNER RATIFIED (December 18, 2026)**

---

## Document Control

| Field | Value |
| :--- | :--- |
| **Document ID** | `PRD-RAG-v5.0-FINAL-SOT` (Supplement 10) |
| **Requirement IDs** | `PRD-RAG-001` through `PRD-RAG-012` |
| **Decisions & Amendments** | `D-119`, `D-132`, `AM-47`, `AM-60`, `ADR-026` |
| **Amends / Extends** | `AI-Agent-Framework.md`, `ADR-014`, `Backend PRD §2.2, §3.11`, `Master PRD §7.18` |
| **Primary Vector Engine** | **MariaDB 11.8 LTS Native `VECTOR(1024)` + Modified HNSW `VECTOR INDEX` + InnoDB `FULLTEXT` (BM25) + Reciprocal Rank Fusion (RRF)** |
| **Pluggable Adapters** | `VectorStoreContract` -> MariaDB 11.8 Native (Profile 2 Default) · PostgreSQL `pgvector` · Qdrant / OpenSearch (Profile 3) · SQLite-vec / Dexie 4 (Offline POS/Mobile) |
| **Official Reference URLs** | https://mariadb.com/docs/server/reference/sql-structure/vectors/vector-overview · https://mariadb.org/projects/mariadb-vector/ · https://qdrant.tech/documentation/ |
| **Configuration Law** | Chunk sizes, RRF weights (`k=60`), confidence refusal threshold (`0.70`), embedding model, reranker, context cap (`80%`), and summary window are 100% Owner-configurable in `SCR-RAG-CENTER`. |

---

## 1. Problem Statement & Core Architecture

Naive single-vector RAG fails in real Pakistani auto-parts ERPs because: (1) pure vectors miss exact OEM/SKU/invoice codes (`55810-60A00`, `SC20HR11`), (2) post-retrieval filtering or prompt-based security leaks multi-tenant & cost-price data, (3) external vector DBs drift out of sync with deleted/repriced ERP records, (4) improper SQL disables MariaDB's HNSW index causing full-table scans, and (5) filling >80% of an LLM's context window degrades reasoning quality exponentially.

**Enterprise Hybrid RAG v2.0** embeds native HNSW vectors + BM25 Full-Text directly inside MariaDB 11.8 LTS (zero extra server on Profile 2!), enforces hard SQL Pre-Retrieval Multi-Tenant & Document-Level RBAC, fuses exact keyword + semantic meaning via Reciprocal Rank Fusion (RRF), cross-encoder reranks top-50 -> top-5/8, enforces mandatory inline citations + `<0.70` confidence refusal, and applies strict Context Engineering (`<=80%` window cap, Lost-in-the-Middle policy pinning, sliding-window auto-summarization, and domain Few-Shot injection).

---

## 2. MariaDB 11.8 Native Vector DDL & Mandatory Inner Top-K Subquery Law

```sql
CREATE TABLE rag_chunks (
    chunk_id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    business_id           BIGINT UNSIGNED NOT NULL,
    branch_id             BIGINT UNSIGNED NULL,
    ulid                  CHAR(26) NOT NULL,
    source_id             BIGINT UNSIGNED NOT NULL,
    module_code           VARCHAR(40) NOT NULL,
    source_record_type    VARCHAR(60) NOT NULL,
    source_record_id      BIGINT UNSIGNED NOT NULL,
    visibility_tier       VARCHAR(30) NOT NULL DEFAULT 'STAFF_INTERNAL',
    acl_roles_json        JSON NOT NULL,
    locale_code           VARCHAR(20) NOT NULL DEFAULT 'en',
    parent_heading_path   VARCHAR(300) NULL,
    content_text          TEXT NOT NULL,
    bilingual_aliases     TEXT NULL,
    content_hash          CHAR(64) NOT NULL,
    embedding             VECTOR(1024) NOT NULL,
    is_deleted            BOOLEAN NOT NULL DEFAULT FALSE,
    version               INT UNSIGNED NOT NULL DEFAULT 1,
    updated_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (chunk_id),
    UNIQUE KEY uk_rag_chunks_biz_ulid (business_id, ulid),
    KEY idx_rag_pre_filter (business_id, is_deleted, visibility_tier, module_code),
    KEY idx_rag_source_rec (business_id, source_record_type, source_record_id),
    FULLTEXT KEY ft_rag_bm25 (content_text, bilingual_aliases),
    VECTOR INDEX idx_rag_hnsw (embedding) M=8 DISTANCE=cosine
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Mandatory MariaDB 11.8 HNSW Inner Top-K Rule (Verified Against Official Docs)
NEVER wrap `VEC_DISTANCE_COSINE()` in outer arithmetic inside `ORDER BY` or use bare `WHERE dist < 0.45` without `ORDER BY dist LIMIT K` (both defeat HNSW). Always query:
```sql
-- STEP A: Indexed Dense Semantic Top-K (HNSW Active)
SELECT * FROM (
    SELECT chunk_id, source_record_type, source_record_id, parent_heading_path, content_text,
           VEC_DISTANCE_COSINE(embedding, VEC_FromText(:query_vec)) AS vector_dist
    FROM rag_chunks
    WHERE business_id = :jwt_business_id
      AND is_deleted = 0
      AND visibility_tier IN (:allowed_tiers)
    ORDER BY vector_dist ASC
    LIMIT 100
) AS dense_candidates
WHERE dense_candidates.vector_dist <= :max_cosine_dist;

-- STEP B: Exact OEM / SKU / Invoice BM25 Top-K (FULLTEXT Active)
SELECT chunk_id, source_record_type, source_record_id, parent_heading_path, content_text,
       MATCH(content_text, bilingual_aliases) AGAINST(:query_text IN NATURAL LANGUAGE MODE) AS bm25_score
FROM rag_chunks
WHERE business_id = :jwt_business_id
  AND is_deleted = 0
  AND visibility_tier IN (:allowed_tiers)
  AND MATCH(content_text, bilingual_aliases) AGAINST(:query_text IN NATURAL LANGUAGE MODE)
ORDER BY bm25_score DESC
LIMIT 100;
```
Fused via Reciprocal Rank Fusion: `RRF(d) = (w_vec / (k + r_vec(d))) + (w_bm25 / (k + r_bm25(d)))`, default `k = 60`, configurable in `SCR-RAG-CENTER`.

---

## 3. Four-Stage Production Pipeline & Context Engineering Laws

1. **Stage 1 — Structure-Aware Contextual Ingestion & Live Event Sync:** Parent-child chunking preserving tables/headings + `bilingual_aliases` (Urdu Nastaliq, Shahmukhi Punjabi, Roman Urdu, local workshop slang). Event Bus (`catalog.product.updated`, `catalog.price.changed`, delete events) immediately updates or tombstones (`is_deleted = 1`) chunks.
2. **Stage 2 — Pre-Retrieval Multi-Tenant & RBAC Gate:** Five visibility tiers (`PUBLIC_STORE`, `CUSTOMER_SELF`, `VENDOR_SELF`, `STAFF_INTERNAL`, `OWNER_RESTRICTED`) enforced strictly in SQL BEFORE scoring using server-verified principal claims.
3. **Stage 3 — Hybrid BM25 + Vector + RRF Fusion:** Merges exact code hits and semantic meaning hits into Top-50 candidates.
4. **Stage 4 — Cross-Encoder Reranking, Grounded Citations & Context Engineering:**
   * Cross-encoder reranks Top-50 -> Top-5/8 precision passages.
   * Score `< 0.70` triggers honest refusal + 1-click HITL human escalation (zero hallucinations).
   * Mandatory inline clickable citations (`[SKU: FL00007]`, `[SOP: Warranty-v2]`) opening directly in `QuickViewDrawer`.
   * **Hard 80% Context Window Cap** + **Lost-in-the-Middle Pinning** (critical policies at prompt start & end) + **Sliding-Window Auto-Summarization** (last 5–10 turns verbatim; older turns compressed to 5–10 lines) + **Domain Few-Shot Injection** + **RAGAS Quality Dashboard** (`rag_eval_runs`) + **Human-Gated Self-Learning (`rag_feedback_queue`)**.

---

## 4. Functional Requirements Register (`PRD-RAG-001` through `PRD-RAG-012`)

| ID | Requirement | Priority | Acceptance Verification |
| :--- | :--- | :---: | :--- |
| `PRD-RAG-001` | Primary Profile 2 vector store uses MariaDB 11.8 LTS native `VECTOR(1024)` + HNSW `VECTOR INDEX` + `FULLTEXT` BM25 inside primary ACID DB | P0 | `EXPLAIN` proves HNSW index utilization via inner top-K subquery |
| `PRD-RAG-002` | Pluggable `VectorStoreContract` supports Qdrant/OpenSearch/pgvector/SQLite-vec via Admin Panel | P1 | Contract test passes identically across MariaDB Native and Qdrant adapter |
| `PRD-RAG-003` | Structure-aware parent-child chunking preserves tables/headings and injects Urdu/Punjabi/Roman Urdu auto-parts aliases | P0 | Fitment query returns complete row with parent vehicle heading |
| `PRD-RAG-004` | Event-Bus sync updates/tombstones `rag_chunks` automatically upon edit/delete | P0 | Deleted policy disappears from RAG queries within 5 seconds |
| `PRD-RAG-005` | Pre-Retrieval SQL enforces `business_id` and `visibility_tier`/`acl_roles_json` from verified principal | P0 | Cross-tenant and Cashier-querying-`OWNER_RESTRICTED` tests return 0 leaks |
| `PRD-RAG-006` | Hybrid retrieval fuses BM25 + Dense Vector via RRF (`k=60`, configurable) | P0 | Exact OEM `55810-60A00` AND Urdu semantic query both rank target SKU in Top-3 |
| `PRD-RAG-007` | Cross-encoder reranker reduces top-50 -> top-5/8; score `<0.70` refuses honestly & offers HITL escalation | P0 | Out-of-domain query triggers refusal with zero hallucinated facts |
| `PRD-RAG-008` | Every RAG answer outputs clickable grounded citations opening `QuickViewDrawer` | P0 | Clicking `[SKU:...]` opens in-place drawer without losing chat state |
| `PRD-RAG-009` | Context budgeter enforces `<=80%` cap, pins policies start/end, auto-summarizes beyond last 5–10 turns | P0 | 50-turn conversation stays under 80% cap with zero policy amnesia |
| `PRD-RAG-010` | Domain Few-Shot examples inject automatically for Urdu/Roman Urdu & JSON extraction | P1 | Schema adherence `>=99%` across bilingual golden set |
| `PRD-RAG-011` | `SCR-RAG-CENTER` tracks live RAGAS metrics (Precision, Recall, Faithfulness) & unanswered queries | P1 | Eval run writes scored metrics to `rag_eval_runs` |
| `PRD-RAG-012` | Self-learning feedback routes strictly through `rag_feedback_queue` human review before indexing | P0 | Unapproved feedback never surfaces in subsequent RAG answers |
