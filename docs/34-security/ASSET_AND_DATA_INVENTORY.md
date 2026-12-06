# Security Asset and Data Inventory

| Asset | Sensitivity | Storage Location | Access Control | Retention & Impact |
|---|---|---|---|---|
| **Session Tokens & Auth Credentials** | Critical | Better Auth cookies (Web) / `expo-secure-store` Keystore (Android) | Authenticated session owner only | Session expiry; compromise enables account takeover |
| **Admin / Moderator Accounts** | Critical | Better Auth + `SajagRole` RBAC | `moderator` / `admin` / `system_operator` + `mfaVerified` | Active tenure; compromise risks false alert publication |
| **Submitted Messages & URLs** | High | In-memory / PostgreSQL (redacted) | Redacted before persistence; `ownerUserId` if signed in | Minimal retention; raw OTPs/PINs never logged |
| **Scam Reports & Internal Notes** | High | Moderation store | `internalReviewNotes` restricted to staff RBAC | Statutory audit retention; exposure risks reporter/target harm |
| **Verified Threat Intelligence** | High | `src/server/intelligence/` | Public read (approved only); staff write with separation of duties | Expiry/revocation enforced; poisoning risks false accusations |
| **ML Datasets & Model Registry** | Medium | `ml/data/`, `src/server/ml/` | Repository / internal `/api/internal/ml/classify` | Versioned; poisoning degrades detection |
| **Audit Logs** | High | `src/server/admin/` | `audit:read` permission only | Append-only governance trail |
