# SAJAG (সজাগ) — URL & Domain Intelligence Architecture

**Date:** 2026-12-06

---

## 1. Non-Fetching Reputation-First MVP Pipeline
1. **Canonicalisation & Scheme Check:** Accept `http`/`https` only (max 2,048 chars); extract registrable domain via Public Suffix List; convert IDNs to Punycode (`xn--`).
2. **Structural & Homograph Checks:** Flag IP literals, Punycode confusables, excessive subdomains impersonating BD brands (`bkash.verify-login.example`), URL shorteners (`bit.ly`, `tinyurl.com`), and `.apk` download paths. *(Never treat `https://` as proof of legitimacy, nor recent registration alone as proof of fraud.)*
3. **Reputation Lookup:** Official BD allowlists → local verified `threat_indicators` → cached **PhishTank** snapshot in Upstash Redis. *(Google Safe Browsing, OpenPhish Community, and VirusTotal Public API are excluded from commercial paths; **Google Web Risk** is budgeted for Horizon 3.)*

## 2. Isolated Live Fetcher (Deferred / Optional Stage 5+)
Only if explicitly approved later, run live redirect/title inspection inside a network-isolated container (`Boundary 4`) blocking RFC1918/loopback/metadata (`169.254.169.254`) IPs, revalidating DNS per redirect (max 3), enforcing 3s connect / 5s total timeout / 512 KB cap, and executing zero downloaded scripts.
