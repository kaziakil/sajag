// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
}));

import { POST as mlClassifyPost } from "@/app/api/internal/ml/classify/route";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import {
  getActiveProductionModel,
  listRegisteredModels,
  promoteMlModel,
} from "@/server/ml/registry";
import { classifyWithMlService } from "@/server/ml/service";
import {
  mlClassificationRequestSchema,
  mlClassificationResponseSchema,
} from "@/server/ml/types";

describe("ML Classification Pipeline, Registry & Fail-Safe Integration (Prompt 37)", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it("registers evaluated baseline models with no unapproved model active in production", () => {
    const models = listRegisteredModels();
    expect(models.length).toBeGreaterThanOrEqual(3);
    expect(getActiveProductionModel()).toBeNull();

    const adminSession = {
      userId: "admin-ml-1",
      role: "admin" as const,
      mfaVerified: true,
    };
    expect(() =>
      promoteMlModel({
        session: adminSession,
        modelId: "sajag-tfidf-svm",
        targetStatus: "production",
      }),
    ).toThrow(/Cannot promote unapproved model/);
  });

  it("validates ML request/response schemas and returns disabled cleanly when no production model is active", async () => {
    expect(
      mlClassificationRequestSchema.safeParse({
        text: "আপনার পিন দিন",
        language: "bangla",
        feature_version: "ml-feat-1.0.0",
      }).success,
    ).toBe(true);

    const out = await classifyWithMlService({
      text: "আপনার পিন দিন",
      language: "bangla",
    });
    expect(out.status).toBe("disabled");
    expect(mlClassificationResponseSchema.safeParse(out).success).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("rejects unauthenticated requests on POST /api/internal/ml/classify with 401", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/internal/ml/classify",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          text: "Test message",
          language: "english",
          feature_version: "ml-feat-1.0.0",
        }),
      },
    );
    expect((await mlClassifyPost(req)).status).toBe(401);
  });

  it("preserves rule-based detection and verdicts in orchestrateAnalysis when ML is disabled", async () => {
    const res = await orchestrateAnalysis({
      inputType: "message",
      text: "আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে। চালু রাখতে এখনই OTP দিন।",
      clientIdentifier: "ml-orchestrator-test",
    });
    expect(res.mlStatus).toBe("disabled");
    expect(res.assessment.verdict).toBe("likely_scam");
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
