# Social Engineering and Urgency Rules

## Rule: `MSG-SOC-URG-001` (`SIG-SOC-URGENCY`)
- **Severity:** `moderate` | **Reliability:** `moderate`
- **Logic:** Requires BOTH an artificial time-pressure phrase (`এখনই`, `জরুরি`, `আজকের মধ্যে`, `ekhoni`, `immediately`, `within 24 hours`, `last chance`) AND a negative consequence/threat (`বন্ধ`, `ব্লক`, `বাতিল`, `জরিমানা`, `মামলা`, `bondho`, `block`, `suspend`, `penalty`, `legal action`).
- **False-Positive Mitigation:** Punctuation (`!!!`), uppercase ratio, and benign urgency ("please reply soon") do not trigger this rule on their own.
