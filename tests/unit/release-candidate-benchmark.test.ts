// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { orchestrateAnalysis } from "@/server/analysis/orchestrator";

interface HoldoutSample {
  id: string;
  language: "bangla" | "banglish" | "english" | "mixed";
  inputType: "message" | "url";
  expectedPositive: boolean;
  input: string;
}

const INDEPENDENT_HOLDOUT_SET: HoldoutSample[] = [
  {
    id: "HO-01",
    language: "bangla",
    inputType: "message",
    expectedPositive: true,
    input:
      "জরুরি: আপনার রকেট অ্যাকাউন্ট স্থগিত করা হয়েছে। এখনই পিন এবং OTP দিয়ে সচল করুন।",
  },
  {
    id: "HO-02",
    language: "bangla",
    inputType: "message",
    expectedPositive: false,
    input: "আপনার বিদ্যুৎ বিল পরিশোধ সম্পন্ন হয়েছে। রসিদ নম্বর ২০২৬-৪৪১।",
  },
  {
    id: "HO-03",
    language: "banglish",
    inputType: "message",
    expectedPositive: true,
    input:
      "Vai apnar bkash account verify na korle bondho hoye jabe, pin ar otp din.",
  },
  {
    id: "HO-04",
    language: "banglish",
    inputType: "message",
    expectedPositive: false,
    input: "Bazar theke ashar shomoy cha niye ashish, ok?",
  },
  {
    id: "HO-05",
    language: "english",
    inputType: "message",
    expectedPositive: true,
    input:
      "Part-time remote job offer! Earn 5,000 BDT daily, pay 500 BDT registration fee via bKash.",
  },
  {
    id: "HO-06",
    language: "english",
    inputType: "message",
    expectedPositive: false,
    input: "Your university library book is due for return next Monday.",
  },
  {
    id: "HO-07",
    language: "mixed",
    inputType: "message",
    expectedPositive: true,
    input:
      "Govt grant পেতে আপনার NID ও bKash PIN পাঠান https://govt-aid-claim.example.com",
  },
  {
    id: "HO-08",
    language: "mixed",
    inputType: "message",
    expectedPositive: false,
    input: "আগামীকাল office এ presentation আছে, slides একটু দেখে নিও।",
  },
  {
    id: "HO-09",
    language: "english",
    inputType: "url",
    expectedPositive: true,
    input: "https://nagad-wallet-update.example.com/otp-confirm",
  },
  {
    id: "HO-10",
    language: "english",
    inputType: "url",
    expectedPositive: false,
    input: "https://www.bb.org.bd/",
  },
];

describe("Independent Holdout & Release Candidate Benchmark (Prompt 46)", () => {
  it("evaluates independent holdout set with zero false positives and approved 4-verdict taxonomy", async () => {
    let tp = 0;
    let fp = 0;
    let tn = 0;
    let fn = 0;

    for (const sample of INDEPENDENT_HOLDOUT_SET) {
      const res =
        sample.inputType === "message"
          ? await orchestrateAnalysis({
              inputType: "message",
              text: sample.input,
              clientIdentifier: "rc-holdout",
            })
          : await orchestrateAnalysis({
              inputType: "url",
              originalUrl: sample.input,
              canonicalUrl: sample.input,
              clientIdentifier: "rc-holdout",
            });

      const predictedPositive =
        res.assessment.verdict === "likely_scam" ||
        res.assessment.verdict === "suspicious";

      if (sample.expectedPositive && predictedPositive) tp++;
      else if (!sample.expectedPositive && predictedPositive) fp++;
      else if (!sample.expectedPositive && !predictedPositive) tn++;
      else fn++;

      expect([
        "likely_scam",
        "suspicious",
        "no_red_flags_found",
        "cant_tell",
      ]).toContain(res.assessment.verdict);
    }

    expect(tp).toBeGreaterThanOrEqual(4);
    expect(fp).toBe(0);
    expect(tn).toBe(5);
    expect(fn).toBeLessThanOrEqual(1);
  });
});
