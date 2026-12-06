# National Launch Risk Register — SAJAG

| Risk | L | I | Early Warning | Mitigation / Owner |
| :--- | :---: | :---: | :--- | :--- |
| False reassurance (`no_red_flags` read as safe) | Med | High | User confusion in feedback | Prominent BN/EN non-guarantee caveats; track comprehension |
| Legitimate bank/MFS false positives | Med | High | False-positive tickets | Holdout MFS regression suite + P1 takedown SOP |
| User shares live OTP/PIN/NID | High | High | Redaction counter spikes | Client warning (`hasLikelySensitiveSecret`) + server scrubbing |
| Traffic spike / Redis bypass / DB outage | Med | High | `/api/v1/health/ready` 503 / Sentry | `DEC-012` Upstash Redis + Vercel edge limits + rollback |
| Unverified accusations / defamation | Low | High | Urgent correction requests | `pending_review` moderation gate + `EX-04` legal review |
| Misinformation / fake SAJAG endorsement claims | Low | Med | Social monitoring | Clear official-channel list; zero unapproved claims |
