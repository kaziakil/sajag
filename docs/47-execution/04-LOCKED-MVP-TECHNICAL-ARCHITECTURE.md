# 04 — Locked MVP Technical Architecture (Prompt 56)

**Work Package:** `ST06-PH13-WP01`  
**Baseline:** `v1.0.0-rc.1`

---

## 1. Architecture Overview (Locked for `v1.0.0`)

```text
[ Citizen Web Browser / Android App (Expo RN) ]
                     │ HTTPS (JSON)
                     ▼
[ Vercel / Next.js App Router (SSR + API Routes) ]
   ├── Security Headers, Input Validation, PII/OTP Redaction
   ├── Rate Limiter ──────────────► [ Upstash Redis ]
   ├── Auth & Sessions ───────────► [ Better Auth ]
   ├── 4-Verdict Fusion Engine
   │     ├── Deterministic Bangladesh Scam & URL Heuristics
   │     ├── Threat-Intel Store Lookup
   │     └── Optional LLM Explainer (strict fallback on timeout/error)
   └── Persistence (Drizzle ORM) ─► [ Neon PostgreSQL ]
```

---

## 2. Locked Stack Components

| Layer | Locked Choice | Why Locked | Change Threshold |
|---|---|---|---|
| **Web & API Runtime** | Next.js (App Router) + TypeScript | Already built, typechecked (`0` errors), built (`pnpm build`), E2E-tested (`12/12`) | Frozen for `v1.0.0` |
| **Database & ORM** | Neon PostgreSQL + Drizzle ORM | Serverless Postgres, schema & migrations committed | Frozen for `v1.0.0` |
| **Cache & Rate Limiting** | Upstash Redis | Low-latency HTTP Redis for serverless rate limits | Frozen for `v1.0.0` |
| **Authentication** | Better Auth | Integrated with Drizzle schema & user dashboard | Frozen for `v1.0.0` |
| **Mobile Companion** | Expo / React Native (`android-app/`) | Share-to-Check intent + Vitest suite ready | Frozen for `v1.0.0` |
| **Hosting** | Vercel (Staging + Production) | Native Next.js deployment & preview environments | `DEC-012` pending |

---

## 3. Architectural Guardrails

1. **Graceful Degradation:** If LLM explanation or external enrichment times out, the fusion engine must still return a deterministic heuristic + threat-intel verdict (or `Insufficient Evidence`) within budget.
2. **Zero Raw Secret / PII Leakage:** OTP codes, PINs, and sensitive tokens are stripped before database writes or telemetry events.
3. **No Architecture Rewrites:** Switching ORMs, auth providers, or mobile frameworks is prohibited during MVP execution (`v1.0.0`).
