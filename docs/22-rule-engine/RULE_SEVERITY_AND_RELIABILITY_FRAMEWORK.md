# Rule Severity and Reliability Framework

## Independent Dimensions
- **Severity (`informational` | `low` | `moderate` | `high` | `critical`):** Potential harm if the observed pattern is part of a real scam (e.g., `URL-HTTP-001` is `informational`; `MSG-CRED-001` is `high`).
- **Reliability (`low` | `moderate` | `high`):** Strength and specificity of the evidence supporting the signal (e.g., `URL-SHORT-001` has `high` reliability that a link is shortened, paired with `low` severity because shorteners are often benign).

## Why They Remain Separate
SAJAG never collapses severity and reliability into an unvalidated scalar probability or exposes internal severity labels as a "scam percentage."
