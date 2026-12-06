# Verification and Evidence Policy

## Separation of Duties (`transitionIndicatorLifecycle`)
The submitter (`submittedByUserId`) is blocked (`403 AUTHORISATION_ERROR`) from verifying or publishing their own candidate. An independent `admin` or `system_operator` must review and transition `candidate -> under_verification -> verified -> published`.
