# 03 — Message Input Component

**Work Package:** `ST06-PH17-WP01`  
**Implementation:** [src/features/message-check/message-checker-form.tsx](../../src/features/message-check/message-checker-form.tsx)

- Multiline `<Textarea>` with accessible `<Label>`, Bangla/English placeholders, clipboard paste helper (`handlePaste`), explicit clear button (`handleClear`), and `MESSAGE_MAX_LENGTH` (`2,000` characters) alignment with `messageInputSchema`.
- Never auto-submits pasted text; users review and click submit explicitly.
