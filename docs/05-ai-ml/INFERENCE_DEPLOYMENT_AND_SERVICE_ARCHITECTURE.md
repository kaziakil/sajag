# SAJAG (সজাগ) — Inference Deployment & Service Architecture

**Date:** 2026-12-06

---

- **Next.js on Vercel (Phase A MVP):** Executes input validation, in-memory OTP/PIN redaction, Unicode/Banglish normalisation, deterministic rules, BD allowlists, cached PhishTank lookup, 4-verdict aggregation, and template explanations synchronously (`p95 ≤ 400ms`).
- **External Python/FastAPI Service (Phase B/C Only):** Deployed as a private, authenticated CPU container (Cloud Run / Fly.io, no GPU unless transformers are proven necessary in Phase C) with a strict `1.5s` timeout, receiving **only redacted text features** via private service-to-service auth.
- **Failure Behaviour:** On timeout or invalid ML response, fall back to Phase A rules and surface `Can't tell` / limitation notice if uncertain.
