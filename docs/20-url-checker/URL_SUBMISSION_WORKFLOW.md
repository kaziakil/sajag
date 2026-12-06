# SAJAG (সজাগ) — URL Submission Workflow

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-09` |

---

## Lifecycle

`Initial` → `Input` → `Client Validation (urlInputSchema)` → `Privacy/HTTP Review` → `POST /api/v1/analyze/url` (`AbortController`) → `Honest 501 DETECTION_ENGINE_PENDING` / `429` / `Retry`. Zero fake scan progress or verdicts.
