# Check History Management

## 1. Scope & Privacy
Authenticated users can view checks explicitly associated with their `ownerUserId` in `listUserHistory` and `getUserHistoryById`.
- Sensitive tokens (OTPs, PINs, account numbers) remain redacted in stored summaries.
- Raw unredacted message bodies are never exposed if redaction occurred during preprocessing.

## 2. Filtering & Detail Revisit
- `/dashboard/history` supports filtering by input type (`message` / `url`), verdict category, and keyword search.
- `/dashboard/history/[id]` enforces `ownerUserId === session.userId` before rendering the saved verdict, confidence tier, signals, and guidance.
