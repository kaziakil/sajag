# Candidate Creation and Provenance

## Implementation (`submitIntelligenceCandidate`)
Requires `moderator`, `admin`, or `system_operator` session (`assertRole`). Records `submittedByUserId`, `sourceName`, `sourceReliability`, `firstObservedAt`, and sets initial status to `candidate` (never published automatically).
