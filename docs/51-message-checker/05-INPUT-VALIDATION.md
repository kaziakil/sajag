# 05 — Input Validation

**Work Package:** `ST06-PH17-WP01`  
**Implementation:** [src/lib/validation/forms.ts](../../src/lib/validation/forms.ts) & [src/app/api/v1/analyze/message/route.ts](../../src/app/api/v1/analyze/message/route.ts)

- Client and server both enforce `messageInputSchema`: trimmed message between `10` and `2,000` characters; empty/whitespace-only inputs are rejected cleanly.
- `POST /api/v1/analyze/message` enforces `Content-Type: application/json` (`415`), valid JSON (`400`), and schema validation (`400`).
