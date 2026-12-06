# SAJAG (সজাগ) — Product Metrics & Analytics Specification

**Date:** 2026-12-06

---

## 1. North-Star Metric

> **North-Star:** **Checks where the user reports changing or confirming their decision**, measured via an optional post-verdict in-product response.  
> *Limitation:* Self-reported and subject to response bias; therefore paired with objective completion, comprehension, and safety guardrail metrics.

## 2. Product & Guardrail Metrics

- **Product Metrics:** Total completed checks, check completion rate, abandonment rate, verdict distribution across the 4 states, decision-change/confirmation rate, repeat usage, report submission rate, language split (`bn`/`banglish`/`en`), and median check time.
- **Safety Guardrails (Override Growth):** False-positive rate on benign BD SMS challenge set, user-reported harm from bad guidance, `Can't tell` rate, verdict-comprehension error rate (`No red flags` ≠ `"Safe"`), privacy complaints, and rate-limit blocks.
- **Privacy Rule:** Analytics events **never** include raw submitted message text, URLs with query tokens, OTPs, PINs, or personal phone numbers.
