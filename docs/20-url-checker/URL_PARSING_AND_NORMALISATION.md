# SAJAG (সজাগ) — URL Parsing & Normalisation

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-04` |
| **File** | `src/server/url-processing/analyzer.ts` |

---

## Five Distinct Representations

`PreprocessedUrl` (`url-preproc-1.0.0`) separates `originalUrl`, standard `URL` parsed properties, `canonicalUrl`, `privacyRedactedUrl` (sensitive query values replaced with `[REDACTED]`), and `features`. Never blindly strips query parameters or fragments.
