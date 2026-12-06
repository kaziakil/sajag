# Message and URL Assessment Policies

## Justified Differences
- **Messages:** Explicit OTP/PIN disclosure requests (`MSG-CRED-001`) or MFS brand + suspension pressure (`MSG-IMP-MFS-001`) carry `high` severity and `high` reliability and justify `likely_scam`.
- **URLs:** Without an external threat-intel reputation feed, a single structural anomaly (such as a shortener or Punycode) is insufficient to prove malice and therefore classifies as `suspicious` rather than `likely_scam`. Only combined high-risk indicators (e.g., brand lookalike + credential path) reach `likely_scam`.
