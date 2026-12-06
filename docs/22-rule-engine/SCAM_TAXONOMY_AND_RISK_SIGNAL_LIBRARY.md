# Scam Taxonomy and Risk Signal Library

## Implemented Scam Categories (9 Categories)
1. `mfs_impersonation` (bKash, Nagad, Rocket, Upay account pressure)
2. `bank_impersonation` (bank/card suspension or KYC pressure)
3. `phishing_url` (IP literals, Punycode/IDN, brand lookalikes, credential paths, shorteners, obfuscation, redirects, HTTP)
4. `job_recruitment` (upfront registration/interview fees)
5. `prize_reward` (unexpected lottery/bonus/prize claims)
6. `government_impersonation` (authority/penalty/fine pressure)
7. `delivery_marketplace` (parcel/customs/advance-fee demands)
8. `investment_financial` (guaranteed return / doubled-money claims)
9. `social_engineering` (OTP/PIN disclosure requests, coercive urgency + threats)

## Risk Signal Library (`src/server/detection/signals.ts`)
Defines **17 versioned `RiskSignalDefinition` entries** (`SIG-CRED-DISCLOSURE`, `SIG-IMP-MFS`, `SIG-IMP-BANK`, `SIG-SOC-URGENCY`, `SIG-PAY-ADVANCE-FEE`, `SIG-PRIZE-LOTTERY`, `SIG-JOB-FEE`, `SIG-IMP-GOV`, `SIG-INV-GUARANTEED`, `SIG-URL-IP-HOST`, `SIG-URL-IDN-PUNYCODE`, `SIG-URL-LOOKALIKE`, `SIG-URL-CRED-PATH`, `SIG-URL-SHORTENER`, `SIG-URL-OBFUSCATION`, `SIG-URL-REDIRECT-PARAM`, `SIG-URL-UNENCRYPTED`), each with independent `severity`, `reliability`, `supportedInputTypes`, `supportedLanguages`, `evidenceRequirements`, and `associatedRuleIds`.
