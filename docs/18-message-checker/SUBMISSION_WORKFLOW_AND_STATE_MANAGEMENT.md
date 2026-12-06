# SAJAG (সজাগ) — Submission Workflow & State Management

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-07` |

---

## 7-Stage Submission Lifecycle

1. **Initial:** Form + privacy guidance.
2. **Client Validation:** `messageInputSchema` inline alert on `< 10` or `> 2,000` chars.
3. **Privacy Review:** Live `hasLikelySensitiveSecret` warning.
4. **Submit:** `submitMessageCheck()` via `apiRequest` + `AbortController`.
5. **Loading:** Disabled submit + `Cancel` button (`aria-busy="true"`).
6. **Honest Completion / Pending:** Displays `engine_pending` notice on `501 DETECTION_ENGINE_PENDING` (zero fake verdicts).
7. **Failure / Retry:** Preserves draft text on `429` or network error with `Try Again`.
