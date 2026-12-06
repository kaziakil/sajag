# Build and Distribution Guide

## 1. Configuration (`android-app/`)
- **Package ID:** `bd.org.sajag.app`
- **Build Profiles (`eas.json`):**
  - `development`: Internal development client APK
  - `preview`: Internal testing `.apk` (`EXPO_PUBLIC_SAJAG_API_URL=https://staging.sajag.org.bd`)
  - `production`: Google Play `.aab` (`EXPO_PUBLIC_SAJAG_API_URL=https://sajag.org.bd`)

## 2. Build Commands (Requires Android SDK or EAS CLI)
1. Install Android workspace dependencies: `cd android-app && pnpm install`
2. Prebuild native Android project: `npx expo prebuild --platform android --clean`
3. Local APK/AAB (with `ANDROID_HOME` configured): `cd android && ./gradlew assembleRelease` / `bundleRelease`
4. Or cloud build via EAS: `eas build --platform android --profile preview`

## 3. Google Play Readiness Checklist (Not Yet Submitted)
- App privacy policy URL, Data Safety declaration (zero SMS/Contacts/Location), target API 35+, signed release keystore, and internal testing track verification must be completed before Play Store release.
