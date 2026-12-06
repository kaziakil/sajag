# SAJAG (সজাগ) — Business Rules & Decision Logic

**Date:** 2026-12-06

| Rule ID | Name | Condition / Trigger | Expected System Behaviour | Exceptions & Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| **BR-ANL-001** | Input Length Bounds | Message < 10 or > 2,000 chars (after trim) | Reject with `400 VALIDATION_ERROR`; prompt user cleanly. | None |
| **BR-PRV-001** | In-Memory Secret Redaction | Input matches 4–6 digit OTP/PIN context or personal phone | Mask (`[REDACTED_OTP]`, `[REDACTED_PHONE]`) before downstream processing or any consented storage. | Raw value never logged |
| **BR-URL-001** | Safe Scheme & IP Literal Block | URL uses non-`http(s)` scheme or private/metadata IP | Reject with `400 UNSAFE_URL` / block fetch; never probe internal network. | None |
| **BR-URL-002** | Missing Intel Non-Safety | External threat-intel feed times out or is unavailable | Do **not** return `No red flags found` solely from missing data; return `Can't tell` or `Suspicious` with limitation notice. | Local allowlist/rule hits still apply |
| **BR-RES-001** | Prohibition of "Safe" & Raw % | Any verdict payload generation | Verdict must be strictly in `{likely_scam, suspicious, no_red_flags_found, cant_tell}`; never output `"Safe"` or numerical % risk. | None |
| **BR-RES-002** | Mandatory Legitimacy Disclaimer | Verdict is `no_red_flags_found` | Always render explicit Bangla/EN disclaimer that absence of red flags does not guarantee legitimacy. | None |
| **BR-RES-003** | Credential Override | Message resembles legitimate template **and** asks for OTP/PIN/password | `CREDENTIAL_REQUEST` overrides benign formatting → `likely_scam`. | None |
| **BR-RES-004** | Conflicting Signals Cap | Benign allowlist signal + concerning heuristic fire together | Route to `suspicious` (`CONFLICTING_SIGNALS`), never `no_red_flags_found`. | None |
| **BR-REP-001** | Report Count ≠ Proof | Indicator has multiple `user_reported` submissions | Keep non-public until human moderator verifies objective evidence. | None |
| **BR-INT-001** | Dispute Immediate Hide | Valid correction/appeal submitted on a `verified` indicator | Transition immediately to `disputed` (hidden from public) pending human review. | Audit logged |
| **BR-INT-002** | Indicator Expiration | `verified` indicator exceeds 90 days without revalidation | Transition to `expired` (excluded from active high-confidence flags until reviewed). | Configurable by `super_admin` |
| **BR-PRV-002** | Granular Consent Isolation | User submits basic check vs report vs research opt-in | Basic checks retain zero raw text; research use requires unchecked-by-default opt-in. | *Act No. 63 of 2026* |
