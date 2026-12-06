# SAJAG (সজাগ) — Performance Benchmark Report

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-14` |

---

## Observed Benchmarks

- Standard 50-char Bangla message inside `POST /api/v1/analyze/message` unit test: **`2.2ms`**.
- 2,000-char mixed Bangla-URL stress test (`preprocessing.test.ts`): **`< 25ms`** (zero external NLP dependencies).
