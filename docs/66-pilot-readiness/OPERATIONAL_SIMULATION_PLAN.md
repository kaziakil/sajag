# Operational Simulation Plan — SAJAG

## 1. User Journey Rehearsal Matrix (Synthetic)
14 core journeys to rehearse in Stage A: first visit, message check, URL check, `likely_scam`, `suspicious`, `no_red_flags`, `cant_tell`, failed analysis, scam report submission, feedback/correction, account registration, analysis history, admin moderation, and awareness discovery.

## 2. Failure & Moderation Rehearsal Scenarios
- **Infrastructure Failures:** DB unreachable, Redis unreachable (`unconfigured_bypass`), ML unavailability, rate-limit exhaustion, oversized/invalid input.
- **Human Moderation & Trust Scenarios:** Duplicate scam reports, unclear evidence, conflicting reports, false accusation against a legitimate organization, urgent unverified claim, user deletion request, and urgent content correction.
- **Invariant:** Simulated threat indicators must **never** be published to any public directory.
