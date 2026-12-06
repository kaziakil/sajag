# SAJAG (সজাগ) — AI Deployment & Infrastructure Assessment

**Date:** 2026-12-06  
**Verified Vercel Limits (2025–2026 Docs):** Standard Vercel Functions have a **250 MB** (Node.js) / **500 MB** (Python) uncompressed bundle cap (with Fluid Compute Large Functions public beta up to 5 GB) and **300s** (Hobby) / **800s** (Pro) max duration.

---

## Deployment Topology Options

| Option | Description | Verdict |
| :--- | :--- | :--- |
| **A. App-Native Lightweight (Next.js / Vercel)** | Deterministic rules, Unicode/Banglish normaliser, PII redactor, cached allowlist/intel lookups in TypeScript | **Use for Stage A MVP Core** — sub-50ms, zero cold-start ML bloat, stateless. |
| **B. Separate Python FastAPI Service** | External container (Cloud Run / Fly.io / Railway, region-aligned) for `scikit-learn` TF-IDF or future `XLM-R`/`IndicBERTv2` + isolated URL fetching | **Use for Stage B/C ML & Isolated URL Fetching** — avoids Vercel bundle bloat and isolates untrusted URLs. |
| **C. Managed Third-Party LLM API** | External commercial LLM calls | **Exclude from verdict path** — privacy (*PDPO 2025*), cost, latency, and hallucination risks. |

### Mandatory Security & Caching Rules
- `Cache-Control: no-store` on all `/api/v1/analyze` responses (never publicly cache user analysis).
- Server-only secrets (`DATABASE_URL`, `UPSTASH_REDIS_REST_TOKEN`, internal FastAPI shared secret) never enter client bundles.
- No local disk persistence; use Neon PostgreSQL + Upstash Redis.
