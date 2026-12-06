# Report to Intelligence Integration

A user report enters `user_reported` state and **never** automatically creates or publishes a threat-intelligence indicator. Any promotion requires moderator verification (`under_review` -> `verified`), PII redaction, and separate `submitIntelligenceCandidate()` + `transitionIndicatorLifecycle()` approval.
