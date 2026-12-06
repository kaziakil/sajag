# SAJAG (সজাগ) — Performance Validation

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-16` |

---

## Observed Benchmarks

- Static URL preprocessing inside `POST /api/v1/analyze/url` unit test measured **`0.44ms`**.
- Zero outbound network requests or heavy client dependencies.
