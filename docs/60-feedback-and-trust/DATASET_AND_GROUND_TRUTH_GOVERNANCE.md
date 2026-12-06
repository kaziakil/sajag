# Dataset and Ground Truth Governance

User feedback opinions are strictly separated from adjudicated ground truth. `researchContribution` consent is explicitly opt-in via `/api/v1/dashboard/settings` (`PATCH`), and `redactSensitiveTokens()` strips secrets from feedback notes before storage.
