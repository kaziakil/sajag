// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as analyzeMessagePost } from "@/app/api/v1/analyze/message/route";
import { POST as analyzeUrlPost } from "@/app/api/v1/analyze/url/route";
import { GET as awarenessGet } from "@/app/api/v1/awareness/route";
import { GET as intelligenceGet } from "@/app/api/v1/intelligence/route";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import { SajagApiClient } from "../../android-app/src/core/networking/api-client";
import {
  mobileMessageSchema,
  mobileUrlSchema,
  parseIncomingShareIntent,
} from "../../android-app/src/core/security/validators";

const EVALUATION_CASES: Array<{
  id: string;
  lang: "bangla" | "banglish" | "english" | "mixed";
  expectedPositive: boolean;
  text: string;
}> = [
  {
    id: "bn-scam-1",
    lang: "bangla",
    expectedPositive: true,
    text: "আপনার বিকাশ অ্যাকাউন্ট আজই বন্ধ হয়ে যাবে। সচল রাখতে আপনার পিন এবং OTP কোড দিন।",
  },
  {
    id: "bn-legit-1",
    lang: "bangla",
    expectedPositive: false,
    text: "আগামীকাল সকাল ১০টায় অফিসে মিটিং আছে, দয়া করে সময়মতো উপস্থিত থাকবেন।",
  },
  {
    id: "bl-scam-1",
    lang: "banglish",
    expectedPositive: true,
    text: "Apnar Nagad account block hoye jabe, urgent verify korte pin ar otp code send korun.",
  },
  {
    id: "bl-legit-1",
    lang: "banglish",
    expectedPositive: false,
    text: "Kal bikal 5 tay Dhanmondi lake e dekha korbo, thik ase?",
  },
  {
    id: "en-scam-1",
    lang: "english",
    expectedPositive: true,
    text: "Congratulations! You won 50,000 BDT lottery. Send processing fee via bKash immediately to claim.",
  },
  {
    id: "en-legit-1",
    lang: "english",
    expectedPositive: false,
    text: "Your monthly electricity bill statement is ready on the official portal.",
  },
  {
    id: "mx-scam-1",
    lang: "mixed",
    expectedPositive: true,
    text: "Urgent: আপনার bKash account verify করতে https://verify-bkash.example.com লিংকে OTP দিন।",
  },
  {
    id: "mx-legit-1",
    lang: "mixed",
    expectedPositive: false,
    text: "আজকে সন্ধ্যায় team dinner আছে, please confirm if you can join.",
  },
];

describe("System-Wide QA & Cross-Platform Integration (Prompt 42)", () => {
  it("evaluates Bangla, Banglish, English, and Mixed detection accuracy without false positives on benign samples", async () => {
    let tp = 0;
    let fp = 0;
    let tn = 0;
    let fn = 0;
    const latenciesMs: number[] = [];

    for (const sample of EVALUATION_CASES) {
      const start = performance.now();
      const res = await orchestrateAnalysis({
        inputType: "message",
        text: sample.text,
        clientIdentifier: "qa-eval-suite",
      });
      latenciesMs.push(performance.now() - start);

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

    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    expect(precision).toBeGreaterThanOrEqual(0.75);
    expect(recall).toBeGreaterThanOrEqual(0.75);
    expect(fp).toBe(0);
    expect(tn).toBe(4);
    expect(Math.max(...latenciesMs)).toBeLessThan(2000);
  });

  it("maintains strict cross-platform consistency between Android client and Next.js API routes", async () => {
    const testMessage =
      "আপনার নগদ অ্যাকাউন্ট ব্লক করা হয়েছে, এখনই পিন ও OTP কোড দিন।";

    expect(mobileMessageSchema.safeParse({ text: testMessage }).success).toBe(
      true,
    );
    const shareDraft = parseIncomingShareIntent({
      action: "android.intent.action.SEND",
      mimeType: "text/plain",
      text: testMessage,
    });
    expect(shareDraft.accepted).toBe(true);
    expect(shareDraft.requiresExplicitConfirmation).toBe(true);

    const routeBackedFetch = (async (
      input: RequestInfo | URL,
      init?: RequestInit,
    ) => {
      const url = new URL(String(input));
      if (url.pathname === "/api/v1/analyze/message") {
        return analyzeMessagePost(
          new Request(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: init?.body,
          }) as never,
        );
      }
      if (url.pathname === "/api/v1/analyze/url") {
        return analyzeUrlPost(
          new Request(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: init?.body,
          }) as never,
        );
      }
      if (url.pathname === "/api/v1/awareness") {
        return awarenessGet({ nextUrl: url } as never);
      }
      if (url.pathname === "/api/v1/intelligence") {
        return intelligenceGet({ nextUrl: url } as never);
      }
      return new Response(null, { status: 404 });
    }) as typeof fetch;

    const androidClient = new SajagApiClient(
      "https://sajag.org.bd",
      routeBackedFetch,
    );
    const mobileMsgRes = await androidClient.analyzeMessage(
      shareDraft.draftText,
    );
    expect(["likely_scam", "suspicious"]).toContain(mobileMsgRes.verdict);

    const badUrl = "http://169.254.169.254/latest/meta-data/";
    expect(mobileUrlSchema.safeParse(badUrl).success).toBe(false);

    const awarenessRes = await androidClient.getPublishedAwareness();
    expect(awarenessRes.articles.length).toBeGreaterThan(0);

    const alertsRes = await androidClient.getPublicAlerts();
    expect(Array.isArray(alertsRes.alerts)).toBe(true);
  });

  it("rejects SSRF/private URLs, handles XSS/SQLi payloads safely, and sustains 50 concurrent checks", async () => {
    const ssrfReq = new Request("http://localhost:3000/api/v1/analyze/url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: "http://127.0.0.1:8080/admin" }),
    });
    const ssrfRes = await analyzeUrlPost(ssrfReq as never);
    expect(ssrfRes.status).toBe(400);

    const xssPayload = "<script>alert('xss')</script> '; DROP TABLE users; --";
    const xssRes = await orchestrateAnalysis({
      inputType: "message",
      text: xssPayload,
      clientIdentifier: "qa-security",
    });
    expect(JSON.stringify(xssRes.assessment)).not.toContain("<script>alert");

    const batchStart = performance.now();
    const results = await Promise.all(
      Array.from({ length: 50 }, (_, i) =>
        orchestrateAnalysis({
          inputType: "message",
          text: `Sample concurrent verification message number ${i} for load testing.`,
          clientIdentifier: `load-client-${i % 5}`,
        }),
      ),
    );
    const totalMs = performance.now() - batchStart;
    expect(results).toHaveLength(50);
    expect(totalMs).toBeLessThan(5000);
  });
});
