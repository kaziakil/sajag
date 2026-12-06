# 04 — URL Validation and Normalisation

**Work Package:** `ST06-PH18-WP01`  
**Implementation:** `urlInputSchema` (`src/lib/validation/forms.ts`) & `preprocessUrl()` (`src/server/url-processing/analyzer.ts`)

- Uses standard `new URL(...)` parsing rather than regex alone.
- Allows only `http:` and `https:` schemes; rejects `javascript:`, `data:`, `file:`, `ftp:`, `blob:`, `localhost`, `127.0.0.1`, `10.0.0.1`, and `169.254.169.254` (cloud metadata).
- Preserves original URL vs. canonical lowercase-hostname analysis representation and `privacyRedactedUrl`.
