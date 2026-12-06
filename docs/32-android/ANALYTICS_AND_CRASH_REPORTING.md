# Analytics and Crash Reporting

## 1. Privacy-First Telemetry Policy
- **Zero third-party ad/tracking SDKs** are bundled in `android-app/package.json`.
- Never log or transmit raw message text, submitted URLs, OTPs/PINs, or session tokens.
- Crash reporting and performance diagnostics (e.g., Sentry React Native with `beforeSend` PII scrubbing) are deferred pending owner approval and consent wiring (`DEC-012`).
