# Input and File Processing Security

## 1. Untrusted Input Controls
- **Messages:** Bounded to 10–2,000 chars, normalised safely, and processed through `redactSensitiveTokens` (`src/lib/security/pii-redactor.ts`).
- **URLs:** Bounded to 2,048 chars; `javascript:`, `file:`, `ftp:`, `data:`, `intent:` and private/local IPs (`127.*`, `10.*`, `192.168.*`, `172.16-31.*`, `169.254.*`, `localhost`, `::1`) are rejected with `400`. Normal analysis never fetches submitted URLs.
- **File Uploads / OCR:** Not enabled in MVP (`docs/32-android/SCREENSHOT_OCR_FEASIBILITY.md`), eliminating arbitrary file-upload and image-parser attack surfaces.
