# Domain, DNS and HTTPS Configuration

## 1. Planned Topology
- Canonical web & API origin: `https://sajag.org.bd` (with optional `www` redirect to apex).
- Android App Links (`autoVerify: true`) configured for `https://sajag.org.bd/results/` and `/intelligence/`.
- Unnecessary subdomains avoided.

## 2. Verification Status
DNS records, domain ownership verification, and live TLS certificate issuance on Vercel remain **pending** until the domain and Vercel project are linked (`DEC-012`).
