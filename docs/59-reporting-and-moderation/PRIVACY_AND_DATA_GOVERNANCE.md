# Privacy and Data Governance

`prepareSanitisedReport()` redacts detected OTP/PIN/NID secrets (`redactedCount`) and strips sensitive URL query parameters before persistence, while `consentModeration` and `consentResearch` are captured as separate explicit flags.
