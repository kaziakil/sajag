# Evidence Presentation

## Module (`src/components/results/EvidenceList.tsx`)
Groups `EvidenceItem[]` by `ScamCategory` (`social_engineering`, `mfs_impersonation`, `bank_impersonation`, `government_impersonation`, `delivery_marketplace`, `job_recruitment`, `prize_reward`, `investment_financial`, `phishing_url`), rendering only categories with triggered evidence. Displays explanation, why it matters, limitation, severity, and reliability without exposing raw credentials.
