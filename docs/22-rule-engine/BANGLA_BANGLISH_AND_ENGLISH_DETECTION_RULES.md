# Bangla, Banglish, and English Detection Rules

## Supported Language Modes
- **Standard & Informal Bangla** (`ওটিপি`, `পিন`, `বিকাশ`, `নগদ`, `রকেট`, `বন্ধ হয়ে যাবে`, `এখনই`, `অগ্রিম টাকা`)
- **Banglish (Romanised Bangla)** (`apnar`, `bondho hoye jabe`, `ekhoni`, `pathan`, `din`, `share korun`, `kauke diben na`)
- **English & Mixed Bangla-English** (e.g., `"Part time job offer confirm korte 500 taka registration fee din."`)

## Design Principles
- **No Auto-Translation:** Patterns match natively in Bangla, Banglish, and English without machine-translation distortion.
- **Co-occurrence Over Single Keywords:** Rules pair contextual intent (e.g., brand + suspension pressure, credential + disclosure verb, job + fee) rather than flagging isolated words.
- **Negation Awareness:** Explicit educational warnings (`never share`, `কখনো শেয়ার করবেন না`, `কাউকে দেবেন না`) suppress false-positive triggers.
