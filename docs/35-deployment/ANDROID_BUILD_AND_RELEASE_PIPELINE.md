# Android Build and Release Pipeline (`android-app/eas.json`)

## 1. Build Profiles
- `development`: Internal dev client APK
- `preview`: Internal testing APK (`EXPO_PUBLIC_SAJAG_API_URL=https://staging.sajag.org.bd`)
- `production`: Google Play `.aab` (`EXPO_PUBLIC_SAJAG_API_URL=https://sajag.org.bd`)

## 2. Signing & Key Management
Release signing keys are managed via Expo EAS / Play App Signing — never committed to git. Internal testing requires `eas build --platform android --profile preview`; public Play Store release requires explicit owner approval.
