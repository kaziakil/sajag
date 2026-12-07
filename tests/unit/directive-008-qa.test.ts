// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as awarenessGet } from "@/app/api/v1/awareness/route";
import { GET as healthGet } from "@/app/api/v1/health/route";
import { GET as intelligenceGet } from "@/app/api/v1/intelligence/route";
import { GET as resultsGet } from "@/app/api/v1/results/[id]/route";
import { GET as statusGet } from "@/app/api/v1/status/route";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import {
  checkRateLimit,
  resetMemoryRateLimiterForTests,
} from "@/server/rate-limit/limiter";

interface EvalSample {
  id: string;
  language: "bangla" | "banglish" | "english" | "mixed";
  category: string;
  expectedPositive: boolean;
  inputType: "message" | "url";
  value: string;
}

const SYNTHETIC_EVAL_DATASET: EvalSample[] = [
  {
    id: "E01",
    language: "bangla",
    category: "mfs_impersonation",
    expectedPositive: true,
    inputType: "message",
    value:
      "জরুরি: আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে। এখনই পিন ১২৩৪ এবং ওটিপি ৪৮২৯১০ দিন।",
  },
  {
    id: "E02",
    language: "bangla",
    category: "prize_reward",
    expectedPositive: true,
    inputType: "message",
    value:
      "অভিনন্দন! আপনি ৫০,০০০ টাকা লটারি জিতেছেন। পুরস্কার পেতে ৫০০ টাকা বিকাশ ফি পাঠান।",
  },
  {
    id: "E03",
    language: "bangla",
    category: "legitimate_bank",
    expectedPositive: false,
    inputType: "message",
    value: "আপনার একাউন্টে ৫০০ টাকা জমা হয়েছে। ধন্যবাদ।",
  },
  {
    id: "E04",
    language: "bangla",
    category: "legitimate_personal",
    expectedPositive: false,
    inputType: "message",
    value: "আগামীকাল সকাল ১০টায় আমাদের মিটিং আছে, সময়মতো চলে এসো।",
  },
  {
    id: "E05",
    language: "banglish",
    category: "mfs_impersonation",
    expectedPositive: true,
    inputType: "message",
    value:
      "Vai apnar Nagad account suspend hobe, ekhoni pin ar otp diye verify korun.",
  },
  {
    id: "E06",
    language: "banglish",
    category: "delivery_scam",
    expectedPositive: true,
    inputType: "message",
    value:
      "Apnar parcel hold ache, custom fee 300 taka bikash korle delivery hobe.",
  },
  {
    id: "E07",
    language: "banglish",
    category: "legitimate_personal",
    expectedPositive: false,
    inputType: "message",
    value: "Ajke office theke ferar shomoy phone dio, eksathe jabo.",
  },
  {
    id: "E08",
    language: "english",
    category: "job_scam",
    expectedPositive: true,
    inputType: "message",
    value:
      "Part-time remote job! Earn 4000 BDT daily, pay 500 BDT registration fee via bKash.",
  },
  {
    id: "E09",
    language: "english",
    category: "unofficial_support",
    expectedPositive: true,
    inputType: "message",
    value:
      "bKash customer support notice: contact our personal WhatsApp number urgently.",
  },
  {
    id: "E10",
    language: "english",
    category: "legitimate_mfs",
    expectedPositive: false,
    inputType: "message",
    value:
      "bKash: You received Tk 500.00 from 01700000000. Never share your PIN or OTP with anyone.",
  },
  {
    id: "E11",
    language: "english",
    category: "legitimate_personal",
    expectedPositive: false,
    inputType: "message",
    value: "Your library book is due for return next Thursday afternoon.",
  },
  {
    id: "E12",
    language: "mixed",
    category: "govt_impersonation",
    expectedPositive: true,
    inputType: "message",
    value:
      "Govt grant পেতে আপনার NID ও bKash PIN পাঠান https://govt-aid-claim.example.com",
  },
  {
    id: "E13",
    language: "mixed",
    category: "legitimate_work",
    expectedPositive: false,
    inputType: "message",
    value: "আগামীকাল office এ presentation আছে, slides একটু দেখে নিও।",
  },
  {
    id: "E14",
    language: "english",
    category: "phishing_url",
    expectedPositive: true,
    inputType: "url",
    value: "https://bkash-kyc-verify.example.com/login",
  },
  {
    id: "E15",
    language: "english",
    category: "shortener_url",
    expectedPositive: true,
    inputType: "url",
    value: "https://bit.ly/3synthetic-scam",
  },
  {
    id: "E16",
    language: "english",
    category: "legitimate_url",
    expectedPositive: false,
    inputType: "url",
    value: "https://www.bb.org.bd/",
  },
];

describe("Execution Directive 008 — Load, Resilience, API Contract & Detection Evaluation", () => {
  afterEach(() => {
    resetMemoryRateLimiterForTests();
  });

  it("handles 50 concurrent analysis requests cleanly with sub-100ms p95 latency and enforces burst rate limits", async () => {
    const start = performance.now();
    const tasks = Array.from({ length: 50 }, (_, i) =>
      i % 2 === 0
        ? orchestrateAnalysis({
            inputType: "message",
            text: "bKash notice: share your OTP 123456 urgently or account suspended.",
            clientIdentifier: `load-msg-${i}`,
          })
        : orchestrateAnalysis({
            inputType: "url",
            originalUrl: "https://bkash-bonus-claim.example.com/verify",
            canonicalUrl: "https://bkash-bonus-claim.example.com/verify",
            clientIdentifier: `load-url-${i}`,
          }),
    );

    const results = await Promise.all(tasks);
    const totalMs = Math.round(performance.now() - start);
    const latencies = results
      .map((r) => r.processingTimeMs)
      .sort((a, b) => a - b);
    const p50 = latencies[Math.floor(latencies.length * 0.5)] ?? 0;
    const p95 = latencies[Math.floor(latencies.length * 0.95)] ?? 0;

    console.log(
      "DIRECTIVE_008_LOAD_50:",
      JSON.stringify({
        count: results.length,
        totalMs,
        p50Ms: p50,
        p95Ms: p95,
      }),
    );
    expect(results).toHaveLength(50);
    expect(p95).toBeLessThan(100);

    // Burst rate limit enforcement
    for (let i = 0; i < 20; i++) {
      const rl = await checkRateLimit("analyze_message", "burst-client", {
        forceMemoryFallback: true,
      });
      expect(rl.allowed).toBe(true);
    }
    const throttled = await checkRateLimit("analyze_message", "burst-client", {
      forceMemoryFallback: true,
    });
    expect(throttled.allowed).toBe(false);
  });

  it("evaluates detection quality across synthetic multilingual dataset and logs exact metrics", async () => {
    let tp = 0;
    let fp = 0;
    let tn = 0;
    let fn = 0;
    let abstained = 0;

    for (const sample of SYNTHETIC_EVAL_DATASET) {
      const res =
        sample.inputType === "message"
          ? await orchestrateAnalysis({
              inputType: "message",
              text: sample.value,
              clientIdentifier: `eval-${sample.id}`,
            })
          : await orchestrateAnalysis({
              inputType: "url",
              originalUrl: sample.value,
              canonicalUrl: sample.value,
              clientIdentifier: `eval-${sample.id}`,
            });

      const verdict = res.assessment.verdict;
      if (verdict === "cant_tell") abstained += 1;
      const predictedPositive =
        verdict === "likely_scam" || verdict === "suspicious";

      if (sample.expectedPositive && predictedPositive) tp += 1;
      else if (!sample.expectedPositive && predictedPositive) fp += 1;
      else if (!sample.expectedPositive && !predictedPositive) tn += 1;
      else if (sample.expectedPositive && !predictedPositive) fn += 1;
    }

    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 =
      precision + recall > 0
        ? (2 * precision * recall) / (precision + recall)
        : 0;
    const fpr = fp + tn > 0 ? fp / (fp + tn) : 0;
    const fnr = fn + tp > 0 ? fn / (fn + tp) : 0;

    console.log(
      "DIRECTIVE_008_SYNTHETIC_EVAL:",
      JSON.stringify({
        total: SYNTHETIC_EVAL_DATASET.length,
        tp,
        fp,
        tn,
        fn,
        abstained,
        precision: Number(precision.toFixed(4)),
        recall: Number(recall.toFixed(4)),
        f1: Number(f1.toFixed(4)),
        fpr: Number(fpr.toFixed(4)),
        fnr: Number(fnr.toFixed(4)),
      }),
    );

    expect(precision).toBeGreaterThanOrEqual(0.85);
    expect(recall).toBeGreaterThanOrEqual(0.85);
    expect(fp).toBe(0);
  });

  it("verifies consistent API contracts across public GET endpoints", async () => {
    const healthRes = await healthGet();
    expect(healthRes.status).toBe(200);
    expect(((await healthRes.json()) as { ok: boolean }).ok).toBe(true);

    const statusRes = await statusGet();
    expect(statusRes.status).toBe(200);
    expect(((await statusRes.json()) as { ok: boolean }).ok).toBe(true);

    const awarenessRes = await awarenessGet(
      new NextRequest("http://localhost/api/v1/awareness"),
    );
    expect(awarenessRes.status).toBe(200);
    expect(((await awarenessRes.json()) as { ok: boolean }).ok).toBe(true);

    const intelRes = await intelligenceGet(
      new NextRequest("http://localhost/api/v1/intelligence"),
    );
    expect(intelRes.status).toBe(200);
    expect(((await intelRes.json()) as { ok: boolean }).ok).toBe(true);

    const badResultRes = await resultsGet(
      new NextRequest("http://localhost/api/v1/results/not-a-uuid"),
      { params: Promise.resolve({ id: "not-a-uuid" }) },
    );
    expect(badResultRes.status).toBe(400);
    expect(((await badResultRes.json()) as { ok: boolean }).ok).toBe(false);
  });
});
