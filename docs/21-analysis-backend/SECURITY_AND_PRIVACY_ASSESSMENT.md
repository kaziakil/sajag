# Security and Privacy Assessment

## Controls Verified
1. **SSRF & Outbound Network Isolation**:
   - `preprocessUrl` blocks `localhost`, loopback, RFC1918 private networks, link-local, and non-HTTP(S) schemes.
   - Neither `orchestrateAnalysis` nor route handlers issue `fetch()` calls to submitted URLs or follow redirects.
2. **Data Minimization & Zero Raw-PII Logging**:
   - `logEvent` records only `correlationId`, `inputType`, `language`, `charLength`, `redactedCount`, `scheme`, `isKnownShortener`, `sensitiveParamCount`, and `processingTimeMs`.
   - Raw message text, phone numbers, PINs/OTPs, and raw URLs are excluded from logs.
3. **Cache Isolation**:
   - Every response from `apiSuccess` and `apiError` includes `Cache-Control: no-store`.
4. **Input Validation & Unguessable IDs**:
   - All request bodies and `[id]` path parameters are validated with strict Zod schemas (`z.string().uuid()`).
5. **No Fabricated Verdicts**:
   - `POST /api/v1/analyze/message` and `POST /api/v1/analyze/url` return `501 DETECTION_ENGINE_PENDING` rather than guessing or mocking safety verdicts.
