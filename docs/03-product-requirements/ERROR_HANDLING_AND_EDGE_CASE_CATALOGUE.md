# SAJAG (সজাগ) — Error Handling & Edge Case Catalogue

**Date:** 2026-12-06

| ID | Category | Trigger | User-Visible Response | Internal Behaviour & Logging | Test Ref |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ERR-INP-01** | Input | Empty / <10 / >2,000 chars | Inline Bangla/EN validation message (`400`) | Reject at Zod boundary; log count only, never text | `TEST-ANL-01` |
| **ERR-INP-02** | Input | Malformed URL or `javascript:`/`127.0.0.1` | Inline error: *"Enter a valid http/https URL"* (`400`) | Reject at Zod/URL parser; zero outbound call | `TEST-URL-01` |
| **ERR-INP-03** | Input | Prompt injection embedded in SMS | Normal 4-verdict check ignoring embedded instructions | Treat as plain text; deterministic rules run normally | `TEST-ADV-01` |
| **ERR-DET-01** | Detection | Threat-intel feed / ML worker timeout | Verdict `Can't tell` (or `Suspicious` if rule hit) + limitation note | Log timeout metric (`service_timeout`); never default to clean | `TEST-URL-02` |
| **ERR-DET-02** | Detection | Conflicting benign + risky signals | Verdict `Suspicious` (`CONFLICTING_SIGNALS`) | Emit conflict reason code | `TEST-RES-02` |
| **ERR-REP-01** | Reporting | Missing consent or rate limit (`429`) | Clear notice to confirm consent or wait | Reject without DB write | `TEST-REP-02` |
| **ERR-ADM-01** | Admin | Unauthorised (`401`), wrong role (`403`), concurrent edit (`409`) | Safe error banner; reload queue item on `409` | Log auth/permission failure to audit stream | `TEST-ADM-02` |
