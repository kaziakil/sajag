# Android Public Release Plan (`bd.org.sajag.app`)

## 1. Staged Release Sequence
1. **Internal Testing Track:** Build preview `.apk` via `eas build --platform android --profile preview` and complete physical-device Share-to-Check (SMS, WhatsApp, Telegram, Chrome, Gmail) and TalkBack audit.
2. **Closed Testing Track:** 20+ testers (or current Play Console minimum requirement verified against Google Play Console policy).
3. **Production Staged Rollout:** `10%` -> `25%` -> `50%` -> `100%` only after crash-free and API-health thresholds are verified and owner approves.

## 2. Data Safety & Permission Alignment
Zero SMS/Call-Log/Contacts/Location permissions requested; Data Safety form must accurately declare user-initiated text/URL analysis and optional account data only.
