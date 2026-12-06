# 22 — Partnership and Ecosystem Risk Register

| Risk | Severity | Mitigation |
|---|---|---|
| Unverified / poisoned partner intelligence | **Critical** | Candidate-only ingestion (`status: "candidate"`), provenance required, separate-duty approval |
| Cross-partner data leakage / excessive scopes | **High** | Scoped tokens, `partnerId` isolation (`403`), zero access to user histories |
| Partner credential compromise | **High** | Expiry, immediate `revokeSandboxCredential`, rate limits (`DEC-012`) |
| Unlawful data sharing / commercial conflict | **High** | Prohibited-data policy, counsel review, strict separation of verdicts from sponsorship |
