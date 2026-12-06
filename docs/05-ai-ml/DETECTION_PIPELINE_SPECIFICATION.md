# SAJAG (সজাগ) — Detection Pipeline Specification

**Date:** 2026-12-06

---

| Stage | Component | Input → Output | Error / Timeout Behaviour |
| :--- | :--- | :--- | :--- |
| **1–2** | Zod + In-Memory Redactor | Raw text/URL → Validated, OTP/PIN-masked string | Reject invalid (`400`); mask secrets before downstream calls |
| **3–5** | Normaliser & Feature Extractor | Masked string → `NFC` text, script tags, extracted URLs/tokens | Fall back to raw-safe tokens if script detector uncertain |
| **6** | Deterministic Rules Engine | Features → `DetectionSignal[]` (`rules_v1`) | Must never fail; synchronous (<10ms) |
| **7** | ML Classifier *(Stage B+)* | Redacted features → `ml_signal` + version | On timeout (>1.5s), omit ML signal & note limitation |
| **8** | Threat-Intel Lookup | Normalised URL/domain → `intel_signal` | On timeout/unavailable, emit `feed_unavailable` (never treat as clean) |
| **9–12** | Aggregator, Verdict, Explanation & Audit | Signals → 1 of 4 Verdicts + `reason_code`s + non-PII metric | `Cache-Control: no-store`; zero raw text logged |
