# SAJAG (সজাগ) — Performance, Scalability & Graceful Degradation

**Date:** 2026-12-06

---

## 1. Latency & Capacity Targets

| Path | Target p50 | Target p95 | Notes |
| :--- | :---: | :---: | :--- |
| **Rules + Cached Threat Intel (Stage A)** | ≤ 150 ms | ≤ 400 ms | Fast mobile UX on 3G/4G in Bangladesh |
| **Rules + Python ML Service (Stage B)** | ≤ 300 ms | ≤ 800 ms | Bounded timeout (e.g., 1.5s) to FastAPI worker |
| **Isolated URL Inspection (Optional)** | ≤ 1.5 s | ≤ 4.0 s | Strict 3s connect / 5s total timeout |

---

## 2. Graceful Degradation Rules

| Failure Mode | System Behaviour | Safety Rule |
| :--- | :--- | :--- |
| **External Threat-Intel Timeout** | Proceed with rules + allowlists; note incomplete intel check | **Never** treat an unavailable feed as `"No red flags found"` if risk is unclear; return `Can't tell` or `Suspicious` with limitation notice |
| **Python ML Service Unavailable** | Fall back to deterministic rules + cached intel | Cap uncertain cases at `Can't tell` |
| **Database Unavailable** | Rules-only in-memory check still works | Disable report submission cleanly with 503 retry message |
| **Oversized / Rate-Limited Input** | Return `400` / `429` structured JSON (`apiError`) | Clear Bangla/English feedback |

*(Preliminary cost scenarios align with `OPERATING_ECONOMICS_AND_FINANCIAL_SCENARIOS.md`: ~\$1–\$15/mo prototype, ~\$240–\$650/mo small public MVP.)*
