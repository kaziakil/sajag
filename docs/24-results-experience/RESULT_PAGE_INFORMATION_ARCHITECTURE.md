# Result Page Information Architecture

## Hierarchy
1. Analysis status, input type, policy version (`VerdictSummary`)
2. Verdict badge, icon, and headline (`VerdictSummary`)
3. Quick summary & why SAJAG reached this conclusion (`AssessmentExplanation`)
4. Recommended immediate protective actions (`RecommendedActions`)
5. Grouped supporting evidence (`EvidenceList`)
6. Assessment limitations (`AssessmentExplanation` & `VerdictSummary`)
7. Optional feedback (`ResultFeedbackSection`)
8. Reporting (`/report?ref=...`), Awareness (`/learn`), and Check Another (`/check/message`, `/check/url`)
