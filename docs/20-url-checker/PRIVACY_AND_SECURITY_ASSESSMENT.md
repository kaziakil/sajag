# SAJAG (সজাগ) — Privacy & Security Assessment

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-13` |

---

## Controls Verified

- Zero raw URLs or query strings logged (`logEvent` records only `urlPreprocVersion`, `scheme`, `isKnownShortener`, `sensitiveParamCount`, `processingTimeMs`).
- Zero `localStorage` persistence of submitted URLs.
- Zero clickable `<a>` links or iframe previews of submitted URLs.
