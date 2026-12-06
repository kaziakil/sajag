# SAJAG (সজাগ) — URL Checker Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-01` |
| **Work Package** | `ST05-PH06-WP01` (Prompt 29) |
| **Route** | `/check/url` (`src/app/check/url/page.tsx`) |

---

## Summary

Implemented `/check/url` (`UrlCheckerForm`, `submitUrlCheck`, `detectSensitiveUrlParams`, `src/server/url-processing/`, and `POST /api/v1/analyze/url`). Performs static URL parsing, SSRF-safe validation, IDN/Punycode & shortener detection, sensitive-parameter redaction, and returns honest `501 DETECTION_ENGINE_PENDING` without ever fetching external URLs.
