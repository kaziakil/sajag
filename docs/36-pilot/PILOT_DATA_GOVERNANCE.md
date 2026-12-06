# Pilot Data Governance

- **Minimisation:** Zero OTPs, PINs, passwords, identity documents, contact lists, or precise GPS locations collected.
- **Separation:** Research evaluation datasets are strictly separated from production records and redacted prior to review.
- **Deletion Honesty:** Mutable user data is purged on deletion request (`requestAccountDeletion`); backup deletion limitations are disclosed transparently (`BACKUP_AND_DISASTER_RECOVERY.md`).
