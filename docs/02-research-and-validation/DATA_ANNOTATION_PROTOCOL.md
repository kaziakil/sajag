# SAJAG (সজাগ) — Data Annotation Protocol & Quality Control

**Date:** 2026-12-06

---

## 1. Independent Double-Annotation Workflow

1. **Standardised Training:** All annotators use the same versioned `SCAM_TAXONOMY_AND_LABELING_GUIDELINES.md`.
2. **Pre-Annotation PII Check:** Verify all OTPs, PINs, passwords, and personal phone/account numbers are redacted before annotation.
3. **Blind Independent Labelling:** At least two annotators independently label each evaluation-set sample.
4. **Agreement Measurement:** Track **Krippendorff's alpha** (handles multi-class & missing data) and **Cohen's kappa**—noting that both can appear artificially low or high under severe class imbalance, so inspect per-class confusion matrices alongside aggregate scores.
5. **Adjudication:** Disagreements and `suspicious_ambiguous` edge cases escalate to a senior adjudicator; resolutions update the versioned guidelines.

---

## 2. Minimum Required Annotation Metadata

- `sample_id` (UUID), `source_category`, `source_ref`, `collected_at`
- `language`, `primary_category`, `subcategory`, `label`
- `evidence_level`, `annotation_status`, `annotator_id` (pseudonymous)
- `adjudication_status`, `dataset_version`, `pii_redacted` (`boolean`)
