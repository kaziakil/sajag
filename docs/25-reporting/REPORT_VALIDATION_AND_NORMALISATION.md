# Report Validation and Normalisation

## Server Validation (`reportSubmissionSchema`)
Validates `category`, `channel`, `description` (10–2,000 chars), `claimedOrganisation`, optional `suspiciousUrl` (via `urlInputSchema` with SSRF/loopback blocking and zero `fetch()`), `analysisRefId` (UUID), and `consentModeration: z.literal(true)`.
