# 11 — Partner Intelligence Contribution Workflow

1. Partner authenticates with `intel:contribute` (`authenticateSandboxPartner`).
2. Schema & provenance metadata validated (`>= 10` chars provenance note).
3. `redactSensitiveTokens` strips any accidental OTPs/PINs.
4. Deduplicated per partner & stored strictly as `status: "candidate"`.
5. Enters human verification + separate-duty publication approval before any public visibility.
