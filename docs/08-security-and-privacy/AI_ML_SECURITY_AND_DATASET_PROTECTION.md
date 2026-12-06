# SAJAG (সজাগ) — AI/ML Security & Dataset Protection

**Date:** 2026-12-06

---

- **Prompt Injection Defence:** Submitted text is **untrusted data**, never executed as instructions; deterministic rules and template explanations cannot be overridden by embedded prompts.
- **Dataset Poisoning & Integrity:** `user_reported` submissions are isolated from training sets; require double annotation, provenance, deduplication, and `frozen_test` isolation.
- **Inference Service Security (Stage B+):** Private FastAPI service authenticated with shared service token + Zod/Pydantic output validation + rate limits; never transmit unredacted PII to external AI APIs.
