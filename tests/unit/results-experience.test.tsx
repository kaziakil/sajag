import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ResultDashboard } from "@/components/results/ResultDashboard";
import { ResultPageClient } from "@/components/results/ResultPageClient";
import { LocaleProvider } from "@/lib/localization/context";
import type { PublicVerdict, VerdictAssessment } from "@/server/verdict/types";

function makeAssessment(verdict: PublicVerdict): VerdictAssessment {
  return {
    assessmentId: "550e8400-e29b-41d4-a716-446655440000",
    verdict,
    qualitativeConfidence: "some_warning_signs",
    summaryBn: "সারাংশ বাংলা",
    summaryEn: "English summary",
    mainReasonBn: "প্রধান কারণ বাংলা",
    mainReasonEn: "English main reason",
    reasons: [
      {
        signalId: "SIG-CRED-DISCLOSURE",
        ruleId: "MSG-CRED-001",
        category: "social_engineering",
        titleBn: "ওটিপি চাওয়া হয়েছে",
        titleEn: "OTP requested",
        severity: "high",
        reliability: "high",
      },
    ],
    evidence: [
      {
        evidenceId: "ev-1",
        ruleId: "MSG-CRED-001",
        signalId: "SIG-CRED-DISCLOSURE",
        evidenceCategory: "social_engineering",
        explanationBn: "ওটিপি চাওয়া হয়েছে",
        explanationEn: "The message asks for an OTP.",
        whyItMattersBn: "ওটিপি শেয়ার করলে অ্যাকাউন্ট ঝুঁকিতে পড়ে।",
        whyItMattersEn: "Sharing an OTP risks account takeover.",
        limitationBn: "একা এটি চূড়ান্ত প্রমাণ নয়।",
        limitationEn: "Alone this is not conclusive proof.",
        matchedPatternCategory: "credential_disclosure_request",
        nonSensitiveContext: "OTP keyword + sharing verb",
        severity: "high",
        reliability: "high",
        sourceComponent: "rule_engine",
        ruleVersion: "1.0.0",
      },
    ],
    recommendedActions: [
      {
        id: "act-1",
        textBn: "কখনো ওটিপি শেয়ার করবেন না।",
        textEn: "Never share your OTP.",
        priority: "immediate",
      },
    ],
    limitationsBn: ["এটি শতভাগ নিশ্চয়তা নয়।"],
    limitationsEn: ["This is not a guarantee of legitimacy."],
    inputType: "message",
    analysisStatus: "completed",
    assessmentPolicyVersion: "policy-1.0.0",
    ruleEngineVersion: "rules-1.0.0",
    aggregatorVersion: "agg-1.0.0",
    processingTimeMs: 1.5,
  };
}

afterEach(() => {
  cleanup();
});

describe("Results Dashboard & Experience (Prompt 33)", () => {
  it("renders all four approved verdict presentations faithfully in Bangla and English", () => {
    const cases: Array<{
      verdict: PublicVerdict;
      enHeadline: RegExp;
      bnHeadline: RegExp;
    }> = [
      {
        verdict: "likely_scam",
        enHeadline: /This looks like a likely scam\./i,
        bnHeadline: /প্রতারণামূলক হওয়ার জোরালো লক্ষণ/,
      },
      {
        verdict: "suspicious",
        enHeadline: /We found some warning signs\./i,
        bnHeadline: /সতর্কতা সংকেত পেয়েছি/,
      },
      {
        verdict: "no_red_flags_found",
        enHeadline: /We didn't find major warning signs\./i,
        bnHeadline: /বড় কোনো সতর্কতা সংকেত শনাক্ত হয়নি/,
      },
      {
        verdict: "cant_tell",
        enHeadline: /We couldn't assess this confidently\./i,
        bnHeadline: /নিশ্চিতভাবে মূল্যায়ন করা যায়নি/,
      },
    ];

    for (const c of cases) {
      const { unmount } = render(
        <ResultDashboard assessment={makeAssessment(c.verdict)} locale="en" />,
      );
      expect(
        screen.getByRole("heading", { name: c.enHeadline }),
      ).toBeInTheDocument();
      if (c.verdict === "no_red_flags_found") {
        expect(
          screen.getAllByText(/not a guarantee of legitimacy/i).length,
        ).toBeGreaterThanOrEqual(1);
      }
      unmount();

      render(
        <ResultDashboard assessment={makeAssessment(c.verdict)} locale="bn" />,
      );
      expect(
        screen.getByRole("heading", { name: c.bnHeadline }),
      ).toBeInTheDocument();
      cleanup();
    }
  });

  it("emits privacy-preserving result_viewed analytics without raw content", () => {
    const listener = vi.fn();
    window.addEventListener("sajag:analytics", listener);

    render(
      <ResultDashboard assessment={makeAssessment("suspicious")} locale="en" />,
    );
    expect(listener).toHaveBeenCalledTimes(1);
    const evt = listener.mock.calls[0]?.[0] as CustomEvent;
    expect(evt.detail).toEqual({
      type: "result_viewed",
      inputType: "message",
      verdict: "suspicious",
    });

    window.removeEventListener("sajag:analytics", listener);
  });

  it("renders graceful unavailable states on ResultPageClient", () => {
    render(
      <LocaleProvider>
        <ResultPageClient status="storage_unconfigured" />
      </LocaleProvider>,
    );
    expect(
      screen.getByRole("heading", { name: /যাচাইয়ের ফলাফল পাওয়া যায়নি/i }),
    ).toBeInTheDocument();
  });
});
