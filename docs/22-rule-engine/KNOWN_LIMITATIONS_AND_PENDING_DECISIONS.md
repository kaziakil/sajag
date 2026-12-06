# Known Limitations and Pending Decisions

## Limitations
1. **No Verdict Generation (`DEC-050`):** The rule engine outputs structured evidence only; 4-tier verdicts (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`) await the Verdict Engine stage.
2. **No External Threat-Intel Reputation Lookups:** URL rules inspect static structure and official domain boundaries only; malicious domain blocklists/feeds are deferred.
3. **Synthetic Corpus Size (29 samples):** Requires expansion with real-world, human-annotated, anonymised submissions after launch.

## Pending Decisions
- Approve `DEC-050` (Stage A Verdict Engine threshold/mapping policy) and `DEC-012` (Neon PostgreSQL & Upstash Redis provisioning).
