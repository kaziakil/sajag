# SAJAG (সজাগ) — Evidence Aggregation & Verdict Engine

**Date:** 2026-12-06

---

## 1. Internal Evidence Representation

Every detection engine emits structured `DetectionSignal` objects:
- `signal_id`, `engine` (`rules` | `threat_intel` | `ml_baseline`)
- `reason_code`, `severity` (`high` | `medium` | `low` | `benign`)
- `source_provenance`, `verification_status` (`verified` | `corroborated` | `unverified` | `heuristic`)
- `freshness_timestamp`
- *(Internal calibrated score is never exposed raw to end users as a "scam percentage".)*

---

## 2. Verdict Policy (Strict 4 Outcomes — Never `"Safe"`)

| Verdict | Trigger Condition |
| :--- | :--- |
| **`Likely scam`** | At least one `verified` high-severity indicator (e.g., verified phishing URL, explicit OTP/PIN solicitation + brand impersonation) OR multiple corroborating high-severity rules without conflicting benign proof. |
| **`Suspicious`** | One or more moderate indicators (e.g., urgency + unfamiliar domain, advance-fee job pattern) requiring caution, OR conflicting signals where risk cannot be ruled out. |
| **`No red flags found`** | Input has sufficient context, passes checks with zero concerning signals, and matches benign/allowlist patterns where applicable. **Must state: "This does not guarantee legitimacy."** |
| **`Can't tell`** | Input is too short/ambiguous, unsupported language/format, external intel timed out with no local signal, or ML confidence is uncalibrated/insufficient. |

---

## 3. Edge-Case Decision Scenarios

1. **Suspicious language, no malicious URL:** `Suspicious` (or `Likely scam` if explicit OTP/PIN theft + impersonation).
2. **Verified phishing URL:** `Likely scam` (`VERIFIED_PHISHING_DOMAIN`).
3. **Resembles legitimate bank SMS:** `No red flags found` + reminder to verify via official app/number.
4. **Unfamiliar financial org name:** `Suspicious` or `Can't tell` (`UNVERIFIED_ENTITY`) — never auto-label scam merely for being unknown.
5. **Phone number with unverified reports (H2+):** `Suspicious` (`UNVERIFIED_PHONE_REPORTS`), never `Likely scam` on report count alone.
6. **Conflicting indicators (e.g., official domain + suspicious urgent text):** `Suspicious` (`CONFLICTING_SIGNALS`).
7. **Uncalibrated Banglish ML hit without rule corroboration:** Cap at `Suspicious` or `Can't tell` until Banglish evaluation is calibrated.
8. **Legitimate-looking template asking for OTP/PIN/password:** **`Likely scam`** (`CREDENTIAL_REQUEST` overrides benign formatting).
