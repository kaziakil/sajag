# Reporting Integration

## 1. Workflow (`app/report.tsx`)
Submits reports to `POST /api/v1/reports` using `SajagApiClient.submitReport()` with:
- Structured category/channel taxonomy matching `src/server/reporting/taxonomy.ts`
- Optional `analysisRefId` linkage from a result screen
- Mandatory `consentModeration: true` confirmation
- Support for anonymous reporting without requiring sign-in
