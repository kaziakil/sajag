# SAJAG (সজাগ) — Internationalised Domain & Homograph Detection

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-05` |

---

## IDN & Punycode Signals

Detects `hasPunycode` (`xn--` labels), `hasNonAsciiHostname`, and `hasMixedScriptLabels` while preserving both original and canonical forms. Never assumes Unicode domains are malicious or claims impersonation without verified evidence.
