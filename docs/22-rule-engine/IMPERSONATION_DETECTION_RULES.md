# Impersonation Detection Rules

## Implemented Rules
- `MSG-IMP-MFS-001` (`SIG-IMP-MFS`, `high` severity, `high` reliability): Requires MFS brand (`bKash`, `বিকাশ`, `Nagad`, `নগদ`, `Rocket`, `রকেট`, `Upay`, `উপায়`) **co-occurring** with suspension/block/KYC/verification pressure, excluding educational warnings.
- `MSG-IMP-BANK-001` (`SIG-IMP-BANK`, `high` severity, `moderate` reliability): Requires bank/card terminology co-occurring with suspension or KYC verification pressure.
- `MSG-GOV-001` (`SIG-IMP-GOV`, `high` severity, `moderate` reliability): Requires government/police/court/NID/tax reference co-occurring with penalty/threat or fee demand.

## Non-Defamation Policy
Rules report **potential impersonation indicators** and never assert that an organisation has been definitively impersonated or accuse legitimate brands.
