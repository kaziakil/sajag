# 14 — Next Sprint Execution Brief: Sprint 7 (`EX-01` & `EX-02`) (Prompt 56)

**Work Package:** `ST06-PH13-WP01`  
**Sprint:** Sprint 7 (Immediate Next Actionable Sprint)  
**Target Gate:** **Gate G1 — Staging Live**

---

## 1. Sprint 7 Objective

Take SAJAG `v1.0.0-rc.1` from a verified local repository to a **live, migrated, rate-limited, smoke-tested staging environment** (`DEC-012` resolution), while initiating Bangladesh legal counsel review (`EX-04`) in parallel.

---

## 2. Concrete Sprint 7 Checklist

1. **`EX-01` — Provision Cloud Services (`DEC-012`):**
   - Create Neon PostgreSQL staging database and obtain `DATABASE_URL`.
   - Create Upstash Redis staging instance and obtain `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`.
   - Generate `BETTER_AUTH_SECRET` and configure `BETTER_AUTH_URL` for staging.
   - Configure Vercel staging project environment variables.
2. **`EX-02` — Deploy, Migrate & Verify Staging:**
   - Run Drizzle schema migrations against staging Neon DB.
   - Seed baseline Bangla awareness guides and initial moderator test account.
   - Verify `GET /api/health` returns `200 OK`.
   - Execute Flows 1–4 (Anonymous check, Scam report, Moderator triage, User dashboard) against the live staging URL.
   - Verify Upstash Redis rate limiting triggers cleanly on burst test and PII/OTP redaction holds in DB rows.
3. **`EX-04` (Parallel Kickoff):**
   - Share `docs/43-legal/` governance & compliance package with Bangladesh legal counsel for review.

---

## 3. Sprint 7 Exit Criteria (Gate G1)

- Live staging URL accessible over HTTPS.
- `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, and Playwright E2E green against `main`.
- Flows 1–4 verified end-to-end on live staging.
