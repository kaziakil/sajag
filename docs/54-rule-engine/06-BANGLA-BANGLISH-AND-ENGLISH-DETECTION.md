# 06 — Bangla, Banglish, and English Detection

**Work Package:** `ST06-PH20-WP01`  
**Implementation:** [src/server/detection/signals.ts](../../src/server/detection/signals.ts)

Supports Bangla Unicode, Romanised Banglish variants, English, and mixed-script messages with embedded URLs via `preprocessMessage()` + `signals.ts`. Banglish transliteration variations not yet in the dictionary are documented as a known limitation for continuous corpus expansion.
