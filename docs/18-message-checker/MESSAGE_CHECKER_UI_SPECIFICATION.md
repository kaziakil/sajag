# SAJAG (সজাগ) — Message Checker UI Specification

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-02` |
| **Component** | `src/features/message-check/message-checker-form.tsx` |

---

## UI Elements

- Bilingual heading & explanation, supported-language helper (`10–2,000` chars), 5-row `Textarea`, live character counter (`aria-live="polite"`), `Paste` & `Clear` buttons (`44×44px`), inline privacy notice (`Lock` icon), non-blocking `Alert` for likely secrets, `Check Message` submit CTA with `Cancel` during request, and honest `engine_pending` / error recovery states.
