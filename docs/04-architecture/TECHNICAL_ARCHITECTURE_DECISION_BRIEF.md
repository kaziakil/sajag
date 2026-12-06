# SAJAG (সজাগ) — Technical Architecture Decision Brief (Gate G0/G1 Bridge)

**Date:** 2026-12-06  
**Recommendation:** **CONDITIONAL GO**

---

## Key Architectural Recommendations

1. **Initial AI Approach:** **Approach E (Hybrid)** starting with **Stage A (Deterministic Rules + Verified Allowlists/Cached Intel + Template Explanations)**, followed by **Stage B (`scikit-learn` TF-IDF + LR/SVM)** once consented data is ready.
2. **Rules Alone for Prototype?** **Yes** — deterministic rules + official allowlists are sufficient, fast, and 100% explainable for the initial feasibility prototype.
3. **Traditional ML & Transformers:** Traditional ML is justified as soon as consented benign + Banglish data is curated; heavy transformers (`XLM-RoBERTa-base` / `IndicBERTv2`, MIT) are **not** justified yet and `BanglaBERT` (`CC BY-NC-SA 4.0`) must remain R&D-only.
4. **LLM Integration:** **Not necessary** for MVP; prohibited from determining verdicts or inventing evidence.
5. **URL Analysis:** **Reputation-first static analysis** (lexical/lookalike/Punycode/cached PhishTank) in MVP; live URL fetching only via an isolated external worker with full SSRF/DNS-rebinding controls.
6. **Phone Numbers & Screenshot OCR:** **Deferred** to Horizon 2 (`DEC-015`).

---

## Conditions for **CONDITIONAL GO**

Proceed to **Stage 3 (PRD, API & Database Schema Design — Gate G1)** under these explicit constraints:
1. Build **Stage A** deterministic + allowlist baseline first; do not train production ML or deploy transformers prematurely.
2. Keep all user analysis transient (`Cache-Control: no-store`, zero raw logging) pending *PDPO 2025* legal counsel review.
3. Enforce SSRF isolation before enabling any live URL fetching.
