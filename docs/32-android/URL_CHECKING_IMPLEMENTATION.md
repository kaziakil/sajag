# URL Checking Implementation

## 1. Validation & Client-Side Protections
- `mobileUrlSchema` blocks `javascript:`, `file:`, `ftp:`, `data:`, and `intent:` schemes as well as private/local hostnames (`localhost`, `127.0.0.1`, `192.168.*`, `10.*`, `172.16-31.*`, `169.254.*`, `::1`).
- Never auto-opens submitted URLs, never renders remote WebView previews, never executes remote scripts, and never follows redirects on the device.

## 2. Backend Integration
Submits via `SajagApiClient.analyzeUrl()` to `POST /api/v1/analyze/url`, where the server's SSRF guard and URL analysis pipeline evaluate the domain safely.
