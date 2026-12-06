# Android Share-to-Check Integration (`ACTION_SEND`)

## 1. Manifest Registration (`plugins/withSajagShareIntent.js`)
The Expo Config Plugin registers `android.intent.action.SEND` and `android.intent.action.SEND_MULTIPLE` for `text/plain` on `MainActivity` with `launchMode="singleTask"`.

## 2. Validation & Explicit Confirmation (`parseIncomingShareIntent`)
- Validates intent action and `text/*` MIME types.
- Rejects empty payloads (`EMPTY_PAYLOAD`) and truncates/rejects oversized payloads (`PAYLOAD_TOO_LARGE` > 4,096 chars).
- Detects whether shared text is a pure URL (`url`), text with embedded URLs (`message_with_url`), or plain text (`message`).
- **Mandatory Confirmation:** Always sets `requiresExplicitConfirmation: true`; shared content opens as an editable draft on the Check screen with an explicit notice explaining what will be submitted. Nothing is ever uploaded automatically.

## 3. Compatibility Note
Automated unit tests verify `ACTION_SEND`, `ACTION_SEND_MULTIPLE`, MIME rejection, and URL extraction. Live device share-sheet testing across SMS, WhatsApp, Telegram, Chrome, and Gmail requires an Android device/emulator build (tracked in `ANDROID_TESTING_AND_QA.md`).
