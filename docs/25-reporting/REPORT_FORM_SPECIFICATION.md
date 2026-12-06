# Report Form Specification

## Fields (`src/app/report/page.tsx`)
- **Required:** `category`, `channel`, `description` (10–2,000 chars), `consentModeration: true`.
- **Optional:** `claimedOrganisation`, `suspiciousUrl`, `incidentDate`, `requestedMoneyOrSecret`, `alreadyAffected`, `consentResearch`, `analysisRefId`.
- If `alreadyAffected` is checked, displays immediate Bangla/English helpline guidance without promising financial recovery.
