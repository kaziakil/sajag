# Contradictory Evidence Handling

## Policy (`src/server/verdict/policy.ts`)
- When `detection.contradictions.length > 0` and `actionableSignals.length <= 1`, `classifyVerdict` refuses to overclaim and returns `cant_tell` (`insufficient_information`).
- Educational OTP warnings (`never share`, `কখনো শেয়ার করবেন না`) are excluded at the rule layer so they produce `no_red_flags_found` rather than false `likely_scam` alerts.
