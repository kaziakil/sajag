# SAJAG (সজাগ) — Logical Dataset Schema & Versioning Architecture

**Date:** 2026-12-06  
**Status:** Logical Design Only (No production database migrations created in Stage 2)

---

## 1. Logical Data Collections

| Collection | Purpose | Access & Retention |
| :--- | :--- | :--- |
| `submission_triage_queue` | Restricted, consented user reports awaiting redaction/review | Moderator RBAC; short-lived (purge raw after redaction/review) |
| `redacted_analysis_samples` | PII-stripped messages for pattern research | Research/Admin RBAC; versioned |
| `annotated_research_samples` | Double-annotated, adjudicated corpus | Research/ML RBAC; campaign-grouped |
| `url_domain_indicators` | Normalised URLs/domains with verification lifecycle | Public read only for `verified` entries |
| `phone_indicators` *(H2+)* | Normalised phone indicators (never public without verification) | Restricted RBAC |
| `verified_brand_allowlists` | Official BD bank/MFS/govt domains & helplines | Public read; Admin write |
| `synthetic_test_samples` | Controlled adversarial & multilingual test cases | `is_synthetic = true`; isolated from real metrics |
| `evaluation_datasets` | Frozen campaign-split test sets | Immutable per version |
| `annotation_adjudication_logs` | Inter-annotator & appeal audit trail | Immutable audit log |

---

## 2. Indicator Governance Lifecycle

Every URL, domain, or phone indicator tracks: `indicator_type`, `normalised_value`, `source`, `evidence`, `first_seen`, `last_seen`, `verification_status`, `source_reliability`, `expires_at`, and `appeal_history`.

**Strict State Machine:**  
`user_reported` → `under_review` → `corroborated` → `verified` (or `expired` / `disputed`).  
> **Rule:** A high `user_reported` count alone **never** promotes an indicator to `verified`.

---

## 3. Versioning & Leakage-Free Splitting

- **Campaign-Aware & Source-Aware Splitting:** Group near-duplicate templates and same-campaign messages together *before* splitting into `train`, `validation`, and `frozen_test` sets so identical scam scripts never leak across splits.
- **Frozen Test Set:** Never used for hyperparameter tuning; paired with an `adversarial_test` set (e.g., Banglish spelling perturbations) and tracked via immutable dataset versions (`v1.0.0`).
