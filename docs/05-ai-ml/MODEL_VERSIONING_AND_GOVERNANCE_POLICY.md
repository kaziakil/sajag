# SAJAG (সজাগ) — Model Versioning & Governance Policy

**Date:** 2026-12-06

---

## 1. 11-Stage Model Lifecycle
`Research Candidate` → `Development` → `Training` → `Evaluation` → `Independent Review` → `Approved Candidate` → `Shadow Evaluation` → `Limited Release` → `Production Deployment` → `Monitoring` → `Rollback / Retirement`.

## 2. Promotion & Approval Rules
- Every model tracks `model_id`, `version_tag`, `dataset_version`, `ruleset_version`, disaggregated eval metrics, and `rollback_ref` in `model_versions`.
- **Promotion Gate:** Never promote a model solely on aggregate accuracy; it must not regress benign BD financial FPR or conceal Banglish weaknesses.
- **Owner Approval Mandatory For:** Promoting any production model, changing verdict thresholds, adding new model/intel providers, or changing training-data sources.
