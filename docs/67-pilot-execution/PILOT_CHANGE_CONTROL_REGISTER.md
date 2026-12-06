# Pilot Change Control Register — SAJAG

## 1. Change Governance Rule
No production detection rules, ML models, verdict copy, or consent/analytics configurations may be modified ad-hoc from single user complaints. Every change requires:
1. Evidence capture + privacy/security impact assessment
2. Reproducible regression test (`Vitest` / `Playwright`)
3. Versioned review & approval
4. Controlled release via `.github/workflows/release.yml`
5. Post-release comparison

## 2. Registered Pilot Changes
- **Count:** `0` post-RC1 field changes (awaiting `DEC-012` staging and Stage A/B activation).
