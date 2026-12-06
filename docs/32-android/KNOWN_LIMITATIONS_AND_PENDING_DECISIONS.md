# Known Limitations and Pending Decisions

1. **No Local Android SDK (`ANDROID_HOME`) on Host:** Binary `.apk`/`.aab` compilation and `adb` emulator/device tests could not run locally; EAS Build or an Android Studio SDK host is required to generate the signed APK.
2. **Real-App Share-Sheet Matrix Pending:** `ACTION_SEND` logic is verified via automated tests, but live share-sheet testing from SMS, WhatsApp, Telegram, Chrome, and Gmail on physical Android devices (Android 10–15) is pending.
3. **FCM Credentials Pending:** Push notifications require Firebase `google-services.json` provisioning.
4. **Backend Provisioning (`DEC-012`):** Production API base URL (`https://sajag.org.bd`) requires live Vercel/Neon/Upstash/Better Auth deployment.
5. **Screenshot OCR Deferred:** Excluded from MVP per `SCREENSHOT_OCR_FEASIBILITY.md`.
