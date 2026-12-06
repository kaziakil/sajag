# Adversarial Robustness Testing

## Coverage
Zero-width characters, repeated characters, and Banglish spelling variants are normalised safely by `preprocessMessage` before reaching `classifyWithMlService` (`redactedText`), preventing crashes or secret leakage.
