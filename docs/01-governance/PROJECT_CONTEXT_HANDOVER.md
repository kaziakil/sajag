# SAJAG (সজাগ) — Project Context Handover

**Last Updated:** 2026-12-06  
**Purpose:** Durable project memory so any future agent session can resume work accurately without relying on chat history.

---

## 1. Context Management Rules

1. Never assume previous conversation history is available.
2. Always read [PROJECT_STATUS.md](PROJECT_STATUS.md), [WORK_PACKAGE_REGISTER.md](WORK_PACKAGE_REGISTER.md), [DECISION_LOG.md](DECISION_LOG.md), and this file before starting work.
3. Never invent the status of an earlier assignment; verify against the repository and registers.
4. Do not repeat completed work without a valid reason.
5. Keep documentation concise, accurate, and cross-referenced via file paths and `STxx-PHxx-WPxx` IDs.

---

## 2. Product Summary

- **Name:** SAJAG (সজাগ)
- **Category:** Bangla-first digital scam detection, verification, and threat-intelligence platform (primarily for Bangladesh).
- **Value Proposition:** *"Before you send money or share a code, check it here."*
- **Languages:** Bangla, Banglish, English.
- **Verdicts (Strict 4-State Model):** `Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`. **Never** use `"Safe"`.

---

## 3. Current Project Position

- **Current Stage:** Stage 1 — Project Initiation and Governance
- **Current Phase:** Phase 2 — Agent Operating Rules & Execution Protocol (Prompt 02)
- **Active Work Packages:** `ST01-PH02-WP01`, `ST01-PH02-WP02` (Complete, awaiting Stage 1 Owner Review)
- **Next Gate:** Owner approval of Stage 1 → transition to **Stage 2: Research and Validation (Gate G0)**.

---

## 4. Latest Approved Decisions & Architecture

- **DEC-001:** 8-stage roadmap with 6 gates (`G0`–`G5`).
- **DEC-002:** Approved stack: Next.js (App Router, TS strict), Tailwind CSS, shadcn/ui, Radix UI, Motion, Lucide, Zod, Neon PostgreSQL + Drizzle ORM, Upstash Redis, Better Auth (pending verification), Resend, Python/scikit-learn/HF/FastAPI for ML, Vitest/RTL/Playwright/axe-core/Lighthouse CI, Sentry/Vercel Analytics, deployed on Vercel.
- **DEC-003:** 4-verdict model; `"Safe"` prohibited.
- **DEC-004:** Detection priority: (1) deterministic rules, (2) evidence-based threat intel, (3) baseline ML, (4) evaluated multilingual models; LLMs cannot independently set verdicts or invent evidence.
- **DEC-005:** Privacy by default (no account required for basic checks, no raw submission retention by default, PII redaction, separation of submissions from public intel).

---

## 5. Repository Structure & Implementation State

- **Git State:** Local `main` branch initialized (commit `5c8a284` for Prompt 01; Prompt 02 updates pending commit). No remote repository linked yet.
- **Code State:** Documentation & governance only (`docs/`, `README.md`, `.gitignore`). No `package.json` or application code exists yet (intentionally deferred to Stage 4).

---

## 6. Known Issues, External Dependencies & Outstanding Approvals

- **Known Gaps (Expected for Stage 1):** No remote GitHub repo, Vercel project, Neon DB, Upstash Redis, or testing tools installed yet.
- **Outstanding Owner Approvals:**
  1. Stage 1 Foundation & Governance Sign-Off (required before Stage 2 begins).
  2. `DEC-012`: GitHub remote repo creation (`kaziakil`) and Vercel project provisioning timing.
- **Pending Technical Verifications (Scheduled for Stage 2):** `DEC-006` (Better Auth compatibility), `DEC-008` (external ML/URL-isolation host), `DEC-011` (Vercel + Neon region pairing).

---

## 7. Next Recommended Actions

Upon Project Owner approval of Stage 1:
1. Begin **Stage 2 (`ST02-PH01-WP01`–`WP04`)**: Bangladesh scam taxonomy & linguistic corpus research, user workflow validation, legal/privacy scoping, and technical compatibility spikes.
2. Prepare Gate **G0** deliverables for owner review.
