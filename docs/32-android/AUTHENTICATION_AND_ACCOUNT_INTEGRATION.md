# Authentication and Account Integration

## 1. Optional Account Experience (`app/(tabs)/account.tsx`)
- Anonymous message/URL checking and reporting remain 100% functional without signing in.
- Signed-in users view personal dashboard counts from `GET /api/v1/dashboard/overview` via `Bearer` token authentication.

## 2. Secure Token Storage (`src/core/security/secure-session.ts`)
Session tokens are persisted exclusively via `expo-secure-store` (backed by Android Keystore / EncryptedSharedPreferences), never in unencrypted `AsyncStorage` or `SharedPreferences`, and never logged.
