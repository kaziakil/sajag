# SAJAG (সজাগ) — Dataset Quality & Model Readiness Report

**Date:** 2026-12-06

---

## 1. Readiness Tiers & Honest Current State

| Tier | Purpose | Current SAJAG Status |
| :--- | :--- | :--- |
| **1. Feasibility Dataset** | Test preprocessing, PII redaction, deterministic rules & baseline pipelines | **Achievable Now** using verified open corpora (`bengali-sms-smishing-dataset`, `BanglaPhish-2026`) + synthetic adversarial tests (subject to license check). |
| **2. Development Dataset** | Train & iterate baseline ML classifiers (`scikit-learn` / multilingual models) | **Not Yet Ready** — lacks sufficient real-world legitimate BD MFS/bank SMS and verified Banglish lures. |
| **3. Evaluation Dataset** | Credibly measure precision, recall, false positives & calibration | **Not Yet Ready** — requires consented real-world collection, double annotation, and campaign-aware frozen test split. |

> **Critical Rule:** Achieving high accuracy on a small or synthetic dataset does **not** prove real-world readiness. SAJAG must not make public accuracy claims until evaluated on an independently curated, campaign-split real-world evaluation set.

---

## 2. Dataset Quality Dashboard Metrics

Track per dataset version:
- **Composition:** Total samples, % verified real-world vs synthetic, legitimate-to-scam ratio, % `suspicious_ambiguous`, breakdown by `language` (`bn`/`banglish`/`en`/`code_mixed`) and `primary_category`.
- **Quality & Safety:** Exact/near-duplicate rate, PII-redaction pass rate (target: 100% before secondary storage), missing-metadata rate, Krippendorff's alpha / adjudication rate, and indicator freshness (age since `last_seen`).
- *(Numerical thresholds for recall/FPR will be set empirically after Stage 2/3 baseline corpus inspection rather than invented now.)*
