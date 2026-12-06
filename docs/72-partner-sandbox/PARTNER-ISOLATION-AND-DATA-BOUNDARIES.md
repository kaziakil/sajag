# Partner Isolation and Data Boundaries — SAJAG

- **Server-Derived Context:** Every `/api/partner/v1/*` route derives `partnerId` strictly from the authenticated credential (`authenticateSandboxPartner()`), never trusting client-supplied org IDs.
- **Cross-Partner IDOR Protection:** `getSandboxAnalysisResultForPartner()` and `listPartnerContributionsForOrg()` enforce `record.partnerId === org.partnerId`, returning `404`/`403` across partners (`tests/unit/ecosystem-partner.test.ts` verified).
- **Zero Production Leakage:** Sandbox routes never write to public scam reports, never publish threat intelligence, and never read private user submissions or admin moderation notes.
