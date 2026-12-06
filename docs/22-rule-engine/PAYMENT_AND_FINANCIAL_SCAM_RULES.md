# Payment and Financial Scam Rules

## Implemented Rules
- `MSG-PAY-FEE-001` (`SIG-PAY-ADVANCE-FEE`, `high` severity, `moderate` reliability): Detects upfront registration, processing, delivery, customs, or tax-fee demands (`রেজিস্ট্রেশন ফি`, `প্রসেসিং ফি`, `ডেলিভারি চার্জ`, `অগ্রিম টাকা`, `registration fee`, `processing fee`, `advance payment`).
- `MSG-JOB-001` (`SIG-JOB-FEE`, `moderate` severity, `moderate` reliability): Pairs job/recruitment offers with upfront payment requests.
- `MSG-PRIZE-001` (`SIG-PRIZE-LOTTERY`, `moderate` severity, `moderate` reliability): Detects lottery/prize/jackpot claims.
- `MSG-INV-001` (`SIG-INV-GUARANTEED`, `moderate` severity, `moderate` reliability): Detects guaranteed-return or double-your-money claims.

## Conservative Boundary
Mentioning bKash, Nagad, Rocket, or BDT amounts in normal cash-in receipts or utility-bill tips does not trigger payment-scam rules.
