# SAJAG (সজাগ) — URL Shortener Identification

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-08` |
| **File** | `src/server/url-processing/shorteners.ts` (`shorteners-2026-12-06`) |

---

## Policy

Identifies common shorteners (`bit.ly`, `tinyurl.com`, `t.co`, `goo.gl`, etc.) as a neutral inspection signal only—never expanding redirects in this stage and never treating a shortener as proof of fraud.
