# 14 — Security and Privacy Testing

**Work Package:** `ST06-PH17-WP01`

`tests/unit/message-check.test.ts` and `tests/unit/security-hardening.test.ts` verify:
- Oversized (>2,000 char) and whitespace-only payload rejection (`400`)
- Non-JSON content-type rejection (`415`)
- OTP/PIN/NID detection (`hasLikelySensitiveSecret`) and token redaction (`redactSensitiveTokens`)
- Safe React text rendering (no HTML/script interpretation of submitted messages)
