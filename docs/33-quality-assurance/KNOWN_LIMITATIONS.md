# Known Limitations (System-Wide QA)

1. **External Infrastructure Pending (`DEC-012`):** Neon PostgreSQL, Upstash Redis, `BETTER_AUTH_SECRET`, transactional email SMTP, and Firebase `google-services.json` are not yet provisioned; persistence and auth/email flows run against in-memory/mocked test boundaries locally.
2. **Android Binary & Physical Device Testing Pending:** No local Android SDK (`ANDROID_HOME`) on the build host; `.apk`/`.aab` build and physical device Share-to-Check / TalkBack testing require EAS Build or an Android Studio host.
3. **ML Dataset Size (`ds-0.1.0-synthetic`):** Current baseline TF-IDF models are trained/evaluated on a small synthetic dataset (`20` train / `16` eval); transformer models (BanglaBERT/XLM-RoBERTa) are deferred (`DEC-008`).
4. **No External Penetration Test or Live Load Test:** Security and load checks reflect automated internal suites only.
