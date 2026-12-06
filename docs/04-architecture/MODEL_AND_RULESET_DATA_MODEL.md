# SAJAG (সজাগ) — Model & Ruleset Data Model

**Date:** 2026-12-06

---

- **`ruleset_versions`:** `id` (UUID), `version_tag` (unique, e.g., `stage-a-1.0.0`), `status` (`active` | `retired` | `rolled_back`), `checksum`, `released_at`.
- **`model_versions`:** `id` (UUID), `version_tag` (unique), `model_type` (`tfidf_lr` | `xlmr`), `dataset_version`, `eval_summary` (`JSONB` — disaggregated Bangla/Banglish/EN metrics), `artifact_uri` (external only—never store model weights in PostgreSQL), `status`, `released_at`.
