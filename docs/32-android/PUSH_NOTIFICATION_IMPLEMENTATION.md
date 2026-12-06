# Push Notification Implementation

## 1. Architecture & Privacy
- Uses `expo-notifications` with runtime permission (`POST_NOTIFICATIONS` on Android 13+) requested only when the user opts in.
- Notification payloads contain generic alert/report status titles only — never private message snippets, OTPs, or personal account data.
- Supports validated deep-link routing (`sajag://` and `https://sajag.org.bd/...` via `autoVerify: true`).

## 2. Current Provisioning Status
Firebase Cloud Messaging (`google-services.json`) project credentials are not yet provisioned; push delivery is ready for FCM binding during release setup (`BUILD_AND_DISTRIBUTION_GUIDE.md`) and is non-blocking for core SAJAG usage.
