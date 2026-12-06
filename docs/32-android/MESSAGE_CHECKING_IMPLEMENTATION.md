# Message Checking Implementation

## 1. Entry Methods
- Manual typing or pasting into `app/(tabs)/check.tsx`.
- Incoming Android Share (`ACTION_SEND` / `ACTION_SEND_MULTIPLE`) pre-filled into a reviewable draft.

## 2. Validation & Privacy
- `mobileMessageSchema` enforces 10–2,000 characters matching `src/lib/validation/forms.ts`.
- `containsLikelySecretToken` detects Bangla (`পিন`, `ওটিপি`, `পাসওয়ার্ড`) and English (`OTP`, `PIN`, `password`) numeric tokens and surfaces a pre-submission warning.
- Submits via `SajagApiClient.analyzeMessage()` to `POST /api/v1/analyze/message`, applying backend preprocessing, redaction, rule/ML/intel fusion, and 4-verdict classification.
