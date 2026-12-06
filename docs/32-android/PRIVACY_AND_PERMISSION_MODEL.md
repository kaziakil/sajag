# Privacy and Permission Model

## 1. Minimum-Permission Manifest (`app.config.ts`)
Permitted:
- `android.permission.INTERNET`
- `android.permission.POST_NOTIFICATIONS`

Explicitly Blocked (`blockedPermissions`):
- `READ_SMS`, `RECEIVE_SMS`, `READ_CONTACTS`, `READ_CALL_LOG`, `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `RECORD_AUDIO`, `CAMERA`

## 2. Zero Surveillance Commitment
SAJAG does not scan incoming SMS in the background, does not use Accessibility Services to monitor other apps, and does not read notifications. Every check is strictly user-initiated.
