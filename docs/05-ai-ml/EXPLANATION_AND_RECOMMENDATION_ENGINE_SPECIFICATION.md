# SAJAG (সজাগ) — Explanation & Recommendation Engine Specification

**Date:** 2026-12-06

---

- **Grounded Template Architecture:** Every `reason_code` maps deterministically to vetted **Bangla (`bn`)** and **English (`en`)** explanation templates matching the user's selected UI language (even when the input is Banglish).
- **LLM Guardrail:** Generative LLMs are **not** used in MVP explanations and must never invent indicators, override verdicts, or claim unverified verification steps occurred.
- **Required Output Structure:** Verdict badge (4 states, never `"Safe"`) → Plain-language summary → Bullet list of matched warning signs → Explicit limitations → Proportionate next-step actions (including official helplines `16247`, `16167`, `16236`, `999`, `scamcheck.gov.bd`).
