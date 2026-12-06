# Android Architecture Decision (ST05-PH18-WP01)

## 1. Framework Evaluation

| Criterion | Option A: React Native + Expo (TypeScript) | Option B: Native Kotlin + Jetpack Compose | Option C: Capacitor (Next.js Wrapper) |
|---|---|---|---|
| **Development Complexity** | Moderate; single TS codebase with native Android config plugin | High; separate Kotlin/Gradle stack & duplicated schemas | Low initial, high friction for native Share-to-Check UX |
| **Existing Code Reuse** | High; reuses TS validation rules, i18n patterns, API contracts & Vitest | Low; requires rewriting all DTOs, validators & i18n in Kotlin | High web reuse, poor native navigation & lifecycle control |
| **Native Integration & Share Intent** | Strong via Expo Config Plugin (`ACTION_SEND`, `ACTION_SEND_MULTIPLE`) + SecureStore | First-class native Android APIs | Limited; requires custom Java/Kotlin bridge for reliable Share-to-Check |
| **Security & Storage** | `expo-secure-store` (Android Keystore / EncryptedSharedPreferences), HTTPS-only | Android Keystore / EncryptedSharedPreferences | WebView storage risks; harder token isolation |
| **Performance** | Near-native RN Fabric/Hermes UI; lightweight forms & feeds | Highest raw native performance | WebView overhead & sluggish low-end Android cold starts |
| **Build & Distribution** | EAS Build + standard Gradle AAB/APK (`expo prebuild --platform android`) | Standard Gradle AAB/APK | Gradle WebView bundle |

## 2. Selected Approach: Option A — React Native with Expo (TypeScript)
**Decision:** Selected **React Native with Expo (`android-app/`)** using Expo Router, `expo-secure-store`, `expo-notifications`, and a custom Expo Config Plugin (`plugins/withSajagShareIntent.js`) for native Android `ACTION_SEND` / `ACTION_SEND_MULTIPLE` intent registration and strict manifest hardening.

**Rationale:**
1. Preserves TypeScript type safety and validation parity (`zod`, URL/SSRF guards, 4-verdict model) with SAJAG's backend without duplicating detection logic.
2. Delivers native Android Share-to-Check, Keystore-backed session storage, and minimum-permission manifest control.
3. Supports reproducible EAS internal APK testing and Google Play App Bundle (`.aab`) releases.
