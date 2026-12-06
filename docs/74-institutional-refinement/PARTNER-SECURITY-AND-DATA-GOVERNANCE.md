# Partner Security and Data Governance — SAJAG

| Data Category | Owner | Permitted Use | Redistribution | Retention / Deletion |
| :--- | :--- | :--- | :--- | :--- |
| Partner-Submitted Messages/URLs | Submitting Partner | Requested verdict generation only | **Prohibited** (no cross-partner/public leak) | Ephemeral / `terminateSandboxPartner()` purge |
| Redacted Candidate Intel (`intel:contribute`) | Submitting Partner -> SAJAG Moderation | Internal verification queue only (`status: "candidate"`) | Only if verified & approved by `admin` | Governance-retained |
| Public Verified Intelligence | SAJAG | Partner feed & public protection | Permitted per feed terms | Expiry / `retracted` supported |
| Partner Usage & Audit Metadata | SAJAG | Quota metering & security audit | Partner sees own usage only (`GET /api/partner/v1/usage`) | Immutable audit log |
