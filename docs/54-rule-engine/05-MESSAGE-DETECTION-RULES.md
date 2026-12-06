# 05 — Message Detection Rules

**Work Package:** `ST06-PH20-WP01`  
**Implementation:** [src/server/detection/rules-message.ts](../../src/server/detection/rules-message.ts)

Implements explainable rules for OTP/PIN disclosure requests (`MSG-CRED-001`), MFS/bank impersonation (`MSG-IMP-MFS-001`), urgency/account-suspension threats, advance-fee/refund/prize claims, job/investment solicitations, and secrecy/social-engineering tactics — explicitly distinguishing educational OTP warnings and normal MFS receipts from active credential-harvesting requests (verified in `tests/unit/rule-engine.test.ts`).
