# SAJAG System Inventory (Prompt 42 Audit)

## 1. Implemented & Verified Modules
- **Public Web App (`src/app/`):** Homepage, `/check/message`, `/check/url`, `/results/[id]`, `/report`, `/intelligence`, `/intelligence/[id]`, `/intelligence/correction`, `/learn/*`, `/about`, `/privacy`, `/robots.txt`, `/sitemap.xml`.
- **Detection & Intelligence Engine:** `src/server/detection/`, `src/server/verdict/`, `src/server/fusion/` (`fusion-1.0.0`), `src/server/intelligence/` (`intel-1.0.0`), `src/server/analysis/orchestrator.ts`.
- **ML Classification Pipeline:** `ml/` (dataset validator + 3 TF-IDF baselines), `src/server/ml/`, `/api/internal/ml/classify`.
- **Admin & Governance:** `src/server/admin/`, `/admin/*`, `/api/v1/admin/*` with RBAC and separation of duties.
- **User Dashboard:** `src/server/dashboard/`, 10 `/dashboard/*` pages, 6 `/api/v1/dashboard/*` endpoints with IDOR checks.
- **Android Companion (`android-app/`):** Expo React Native app with 5-tab navigation, Share-to-Check (`ACTION_SEND`, `ACTION_SEND_MULTIPLE`), `SajagApiClient`, `expo-secure-store`, and `public:` offline cache.

## 2. Environment-Dependent / Deferred Components
- **PostgreSQL & Redis (`DEC-012`):** Drizzle schema & Better Auth integration exist, while local/test runs operate on in-memory fallback stores until Neon/Upstash credentials are provisioned.
- **Android Binary `.apk`/`.aab` & Real-Device Testing:** Android SDK (`ANDROID_HOME`) is not installed on the current host; requires EAS Build or Android Studio host.
- **Outbound Transactional Email & FCM Push:** Preferences and client wrappers are implemented; SMTP/FCM credentials are pending provisioning.
- **Screenshot OCR:** Evaluated and deferred post-MVP (`docs/32-android/SCREENSHOT_OCR_FEASIBILITY.md`).
