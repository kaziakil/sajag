# Threat Intelligence Boundary

## Non-Publication Policy
Reports enter `scam_reports` with `status: "user_reported"`. They are NEVER auto-published to public threat-intel tables (`threat_indicators`), never auto-verified, and require explicit human moderation (`moderation_decisions`) and separate verification before becoming intelligence candidates.
