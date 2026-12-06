# SAJAG (সজাগ) — Decision Log

Record of significant product, architectural, and technical decisions.

---

## Approved Baseline Decisions

| ID | Date | Context | Decision | Alternatives Considered | Reasoning | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **DEC-001** | 2026-12-06 | Project execution structure | Adopt the 8-stage roadmap and 6 approval gates (G0–G5). | Ad-hoc feature-driven sprints without formal gates. | Ensures research, privacy, security, and UX validation before heavy implementation and launch. | **Approved** |
| **DEC-002** | 2026-12-06 | Core application stack | Adopt Next.js (App Router, TS strict), Tailwind, shadcn/ui, Neon PostgreSQL + Drizzle ORM, Upstash Redis, Python/scikit-learn/HF/FastAPI for ML, deployed on Vercel. | Separate SPA + Express/Django backend; microservices from day one. | Optimises for Vercel deployment, server-first security, rapid iteration, and clean modular monolith boundaries. | **Approved** |
| **DEC-003** | 2026-12-06 | User-facing verdict model | Support exactly 4 verdicts: `Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`. Never use `Safe`. | Binary `Safe / Scam` classification. | Binary labels create false confidence; 4-state model prioritises accuracy, transparency, and user protection. | **Approved** |
| **DEC-004** | 2026-12-06 | Detection & AI architecture | Prioritise: (1) deterministic rules, (2) evidence-based threat-intel matching, (3) baseline ML classifier, (4) evaluated multilingual models. LLMs may not independently decide verdicts or invent evidence. | Pure LLM wrapper for scam detection. | Deterministic + evidence-backed layers prevent hallucinated verdicts, reduce latency/cost, and ensure auditability. | **Approved** |
| **DEC-005** | 2026-12-06 | Privacy & submission handling | Do not require accounts for basic checks; do not retain raw submitted content by default; redact PII before secondary use; keep user submissions separate from public threat intel. | Mandatory login + full raw message retention. | Minimises privacy/legal exposure and lowers friction at the moment of scam decision. | **Approved** |
| **DEC-013** | 2026-12-06 | Agent execution & governance protocol | Adopt 6-tier source-of-truth hierarchy, 7-step task lifecycle, `STxx-PHxx-WPxx` work-package IDs, `1–5` Likelihood × Impact risk scoring, Definition of Done, and Conventional Commits / PR workflow. | Informal task tracking and qualitative-only risk labels. | Ensures repeatability, traceability, durable context handover, and strict human approval boundaries across sessions. | **Approved (Prompt 02)** |
| **DEC-014** | 2026-12-06 | Package manager & ESLint/TS compatibility | Use `pnpm` (`12.26.0`) with `pnpm-workspace.yaml` `allowBuilds`, pinning `typescript@^5.9.3` and `eslint@^9.39.0` for `eslint-config-next@16.5.0` peer compatibility. | `npm`/`yarn`; `typescript@7` / `eslint@10` with peer warnings. | Avoids competing lockfiles and ensures clean `tsc --noEmit`, `eslint .`, and `next build` execution. | **Approved (Prompt 03)** |
| **DEC-015** | 2026-12-06 | MVP scope refinement post-ScamCheck research | Defer Screenshot OCR (already on `scamcheck.gov.bd`; high PII risk), Public Phone Directory (defamation risk), and Institutional APIs to Horizon 2/3; focus MVP on Bangla/Banglish/English text & isolated URL checks + guided official routing. | Include OCR and public phone directory in MVP. | Avoids duplicating `scamcheck.gov.bd`, reduces PII/defamation liability under *Personal Data Protection Ordinance, 2025*, and keeps MVP focused. | **Proposed (Awaiting Owner Approval)** |
| **DEC-016** | 2026-12-06 | Competitive positioning & strategic direction | Adopt **Option C (Staged: Complementary Consumer MVP → Institutional Intel)** with 3 pillars: (1) Bangla/Banglish MFS pre-action checking, (2) Explainable 4-verdict transparency, (3) Privacy-minimising bridge to official action. Core consumer checking remains permanently free. | Standalone rival to `scamcheck.gov.bd` (Option A) or grant-only public layer (Option B). | Avoids duplicating `scamcheck.gov.bd` while preserving long-term Horizon 3 B2B sustainability. | **Proposed (Awaiting Owner Approval)** |
| **DEC-017** | 2026-12-06 | Business model & monetisation boundaries | Adopt **Hybrid Model F** (free ad-free consumer checking + non-dilutive grants in H1/H2 → B2B threat-intel/API subscriptions in H3). Exclude consumer paywalls, ad networks, and selling user data. | Consumer freemium/subscription or ad-supported model. | Alternatives are free (`scamcheck.gov.bd`, Google); consumer paywalls or ads would undermine trust and adoption. | **Proposed (Awaiting Owner Approval)** |

---

## Open / Pending Decisions (Awaiting Verification or Owner Approval)

| ID | Date | Context | Proposed Options / Open Question | Target Stage | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DEC-006** | 2026-12-06 | Authentication compatibility | Verify **Better Auth** compatibility with Next.js App Router, Drizzle ORM, and Neon PostgreSQL, plus RBAC support for moderation/admin roles. | Stage 2 / 3 | **Pending Verification** |
| **DEC-007** | 2026-12-06 | Typography selection | Finalise Latin font (`Geist Sans` vs `Inter`) and Bengali font (`Noto Sans Bengali` vs `Hind Siliguri`) after conjunct and mixed-script device testing. | Stage 4 (G2) | **Open** |
| **DEC-008** | 2026-12-06 | External ML & URL inspection hosting | Select managed external service for heavy Python/FastAPI ML inference and isolated SSRF-safe URL fetching (e.g., Cloud Run, Fly.io, Railway, or dedicated container). | Stage 2 / 3 (G1) | **Open** |
| **DEC-009** | 2026-12-06 | Analytics & privacy review | Confirm whether **PostHog** is approved for production after privacy/consent review, or restrict to privacy-preserving first-party/Vercel metrics. | Stage 3 / 6 (G4) | **Open** |
| **DEC-010** | 2026-12-06 | Object storage & background jobs | Confirm **Vercel Blob** vs **Cloudflare R2** (if object storage is needed) and **Inngest** vs **Trigger.dev** for reliable async workflows. | Stage 3 (G1) | **Open** |
| **DEC-011** | 2026-12-06 | Cloud region & latency | Select Vercel function region (e.g., Singapore `sin1` or Mumbai `bom1`) and matching Neon PostgreSQL region for lowest latency to Bangladesh. | Stage 3 / 4 | **Open** |
| **DEC-012** | 2026-12-06 | GitHub & Vercel project linking | Confirm GitHub repository name/visibility under `kaziakil` and Vercel team/project setup for Dev, Preview, and Production environments. | Stage 1 / 4 | **Awaiting Owner Input** |
