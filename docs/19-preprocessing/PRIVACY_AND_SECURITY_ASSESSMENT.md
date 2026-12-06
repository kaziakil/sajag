# SAJAG (সজাগ) — Privacy & Security Assessment

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-12` |

---

## Privacy & Security Controls

- Zero raw message text or redacted values logged (`logEvent` emits only `preprocessingVersion`, `language`, `charLength`, `redactedCount`, `processingTimeMs`).
- Zero external third-party NLP API calls.
- Zero URL fetching during extraction.
