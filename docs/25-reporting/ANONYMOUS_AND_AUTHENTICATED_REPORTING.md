# Anonymous and Authenticated Reporting

## Access Policy
- Anonymous users can submit reports on `/report` without creating an account.
- Client IP is SHA-256 hashed into `consent_records.subject_ref` for consent provenance and rate-limited via `"reports"` policy.
- Public status lookup exposes only non-sensitive status fields by unguessable UUID.
