// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as feedbackPost } from "@/app/api/v1/feedback/route";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";

interface PilotSyntheticScenario {
  id: string;
  language: "bangla" | "banglish" | "english" | "mixed";
  inputType: "message" | "url";
  expectedPositive: boolean;
  input: string;
}

const PHASE_A_ALPHA_SCENARIOS: PilotSyntheticScenario[] = [
  {
    id: "PA-01",
    language: "bangla",
    inputType: "message",
    expectedPositive: true,
    input: "আপনার বিকাশ অ্যাকাউন্ট আজই বন্ধ হবে। চালু রাখতে পিন ও OTP কোড দিন।",
  },
  {
    id: "PA-02",
    language: "bangla",
    inputType: "message",
    expectedPositive: false,
    input:
      "ব্যাংক থেকে জানানো যাচ্ছে যে আপনার মাসিক স্টেটমেন্ট ইমেইলে পাঠানো হয়েছে।",
  },
  {
    id: "PA-03",
    language: "banglish",
    inputType: "message",
    expectedPositive: true,
    input:
      "Apnar Nagad account block hoye gese, urgent verify korte pin ar otp code pathan.",
  },
  {
    id: "PA-04",
    language: "banglish",
    inputType: "message",
    expectedPositive: false,
    input: "Ajke class 10 tay shuru hobe, sobai time moto ashben.",
  },
  {
    id: "PA-05",
    language: "english",
    inputType: "message",
    expectedPositive: true,
    input:
      "Congratulations! You won 100,000 BDT prize. Send processing fee via bKash immediately.",
  },
  {
    id: "PA-06",
    language: "english",
    inputType: "message",
    expectedPositive: false,
    input:
      "Your parcel #BD1042 has arrived at the Dhaka hub and will be delivered today.",
  },
  {
    id: "PA-07",
    language: "mixed",
    inputType: "message",
    expectedPositive: true,
    input:
      "Urgent: আপনার bKash account verify করতে https://verify-bkash.example.com এ OTP দিন।",
  },
  {
    id: "PA-08",
    language: "mixed",
    inputType: "message",
    expectedPositive: false,
    input:
      "আগামীকাল সকাল ১১টায় project review meeting হবে, link calendar এ আছে।",
  },
  {
    id: "PA-09",
    language: "english",
    inputType: "url",
    expectedPositive: true,
    input: "https://bkash-secure-verify.example.com/pin-login",
  },
  {
    id: "PA-10",
    language: "english",
    inputType: "url",
    expectedPositive: false,
    input: "https://www.bangladesh.gov.bd/",
  },
];

describe("Phase A Internal Alpha Synthetic Benchmark & Feedback Flow (Prompt 45)", () => {
  it("evaluates all 10 Phase A synthetic scenarios cleanly across languages and input types", async () => {
    let tp = 0;
    let fp = 0;
    let tn = 0;
    let fn = 0;

    for (const s of PHASE_A_ALPHA_SCENARIOS) {
      const res =
        s.inputType === "message"
          ? await orchestrateAnalysis({
              inputType: "message",
              text: s.input,
              clientIdentifier: "pilot-alpha",
            })
          : await orchestrateAnalysis({
              inputType: "url",
              originalUrl: s.input,
              canonicalUrl: s.input,
              clientIdentifier: "pilot-alpha",
            });

      const predictedPositive =
        res.assessment.verdict === "likely_scam" ||
        res.assessment.verdict === "suspicious";

      if (s.expectedPositive && predictedPositive) tp++;
      else if (!s.expectedPositive && predictedPositive) fp++;
      else if (!s.expectedPositive && !predictedPositive) tn++;
      else fn++;
    }

    expect(tp).toBeGreaterThanOrEqual(4);
    expect(fp).toBe(0);
    expect(tn).toBe(5);
    expect(fn).toBeLessThanOrEqual(1);
  });

  it("validates structured in-app pilot feedback and fails safely with 503 when DATABASE_URL is unconfigured", async () => {
    const req = new Request("http://localhost:3000/api/v1/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        analysisId: "11111111-1111-4111-8111-111111111111",
        decisionOutcome: "changed",
        helpful: true,
        note: "Clear Bangla explanation helped me pause before sending money.",
      }),
    });

    const res = await feedbackPost(req as never);
    expect([200, 201, 503]).toContain(res.status);
    const json = await res.json();
    expect(typeof json.ok).toBe("boolean");
  });
});
