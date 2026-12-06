# 06 — Multilingual Input Handling

**Work Package:** `ST06-PH17-WP01`

`normaliseMessagePreserveSignals()` and `messageInputSchema` handle Bangla Unicode, Banglish, English, mixed scripts, line breaks, emojis, and embedded URLs without stripping scam signals or imposing language restrictions (verified in `tests/unit/message-check.test.ts`).
