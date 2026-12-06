# SAJAG (সজাগ) — Message Checking Prototype

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-04` |
| **Component** | `src/components/checker/checker-workspace.tsx` + `runMockMessageAnalysis` |

---

## Implemented Behaviour

- **Inputs & Utilities:** `5`-row Bangla/Banglish/English textarea (`10..2,000` chars), character counter appearing at `≥ 1,600` chars, `Paste` (`navigator.clipboard.readText()` with fallback hint) & `Clear` buttons, and inline privacy reminder.
- **Client PII Guardrail:** `detectSensitivePiiWarning()` triggers a non-blocking warning banner if personal PIN/OTP/NID digit patterns are detected.
- **Synthetic Sample Chips:** 4 one-tap fictional messages demonstrating `likely_scam`, `suspicious`, `no_red_flags_found`, and `cant_tell`.
- **Simulated Edge Cases:** Supports `[sim:slow]`, `[sim:timeout]`, and `[sim:network_error]` tokens for QA testing, with `AbortController` cancellation and draft-preserving retry.
