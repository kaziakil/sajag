# Message Result Experience

## Flow
Submitting a message on `/check/message` calls `POST /api/v1/analyze/message`, receives `VerdictAssessment`, and renders `ResultDashboard` inline via `VerdictResultCard` without exposing raw OTPs, PINs, or NIDs.
