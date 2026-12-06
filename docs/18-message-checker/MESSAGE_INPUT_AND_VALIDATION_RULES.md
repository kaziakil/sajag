# SAJAG (সজাগ) — Message Input & Validation Rules

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-03` |
| **Schema** | `messageInputSchema` (`src/lib/validation/forms.ts`) |

---

## Validation & Normalisation

- **Bounds:** `10..2,000` characters after trimming outer whitespace (`whitespace-only` rejected).
- **Normalisation (`normaliseMessagePreserveSignals`):** Applies `NFC` Unicode normalisation and trims outer whitespace while preserving line breaks, punctuation, emojis, and embedded URLs.
- **Authoritative Server Check:** `POST /api/v1/analyze/message` validates `Content-Type: application/json`, parses JSON safely, and runs `messageInputSchema.safeParse()`.
