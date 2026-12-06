// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import * as detectionEngine from "@/server/detection/engine";
import { runUnifiedDetectionFusion } from "@/server/fusion/engine";
import * as mlService from "@/server/ml/service";
import { preprocessMessage } from "@/server/preprocessing/pipeline";
import { preprocessUrl } from "@/server/url-processing/analyzer";
import { assessVerdict } from "@/server/verdict/engine";

describe("Unified Detection Intelligence Fusion (Prompt 38)", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("fuses rule evidence with verified threat-intelligence matches for URLs without fetching", async () => {
    const pre = preprocessUrl(
      "https://bkash-verify.example.com/login",
      "https://bkash-verify.example.com/login",
    );
    const fused = await runUnifiedDetectionFusion({
      inputType: "url",
      preprocessed: pre,
    });

    expect(fused.analysisStatus).toBe("completed");
    expect(fused.componentStatus).toEqual({
      rules: "completed",
      ml: "skipped",
      intelligence: "completed",
    });
    expect(fused.unifiedEvidence.some((e) => e.evidenceType === "rule")).toBe(
      true,
    );
    expect(
      fused.unifiedEvidence.some((e) => e.evidenceType === "intelligence"),
    ).toBe(true);
    expect(
      fused.fusedDetection.triggeredRules.map((r) => r.signalId),
    ).toContain("SIG-INTEL-VERIFIED-MATCH");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("excludes expired and revoked threat indicators during fusion", async () => {
    const expired = await runUnifiedDetectionFusion({
      inputType: "url",
      preprocessed: preprocessUrl(
        "https://expired-phish.example.net/help",
        "https://expired-phish.example.net/help",
      ),
    });
    expect(
      expired.unifiedEvidence.some((e) => e.evidenceType === "intelligence"),
    ).toBe(false);

    const revoked = await runUnifiedDetectionFusion({
      inputType: "url",
      preprocessed: preprocessUrl(
        "https://revoked-domain.example.org/help",
        "https://revoked-domain.example.org/help",
      ),
    });
    expect(
      revoked.unifiedEvidence.some((e) => e.evidenceType === "intelligence"),
    ).toBe(false);
  });

  it("records contradiction when ML predicts scam with zero corroborating rules, yielding cant_tell", async () => {
    vi.spyOn(mlService, "classifyWithMlService").mockResolvedValueOnce({
      model_id: "sajag-tfidf-svm",
      model_version: "0.1.0-exp",
      feature_version: "ml-feat-1.0.0",
      predicted_class: "scam",
      predicted_category: "mfs_impersonation",
      internal_score: 0.8,
      status: "completed",
    });

    const pre = preprocessMessage("Hello friend, see you at 5pm today.");
    const fused = await runUnifiedDetectionFusion({
      inputType: "message",
      preprocessed: pre,
    });

    expect(fused.componentStatus.ml).toBe("completed");
    expect(fused.fusedDetection.contradictions).toHaveLength(1);

    const verdict = assessVerdict({
      assessmentId: "conflict-1",
      detection: fused.fusedDetection,
      inputType: "message",
      analysisStatus: fused.analysisStatus,
    });
    expect(verdict.verdict).toBe("cant_tell");
  });

  it("degrades rule-engine failure to analysisStatus=failed and cant_tell (never no_red_flags_found)", async () => {
    vi.spyOn(detectionEngine, "runRuleEngine").mockImplementationOnce(() => {
      throw new Error("Simulated rule failure");
    });

    const pre = preprocessMessage("আপনার বিকাশ পিন পাঠান");
    const fused = await runUnifiedDetectionFusion({
      inputType: "message",
      preprocessed: pre,
    });

    expect(fused.componentStatus.rules).toBe("failed");
    expect(fused.analysisStatus).toBe("failed");

    const verdict = assessVerdict({
      assessmentId: "fail-1",
      detection: fused.fusedDetection,
      inputType: "message",
      analysisStatus: fused.analysisStatus,
    });
    expect(verdict.verdict).toBe("cant_tell");
  });

  it("exposes componentStatus and full version metadata via orchestrateAnalysis", async () => {
    const res = await orchestrateAnalysis({
      inputType: "url",
      originalUrl: "https://bkash-verify.example.com/login",
      canonicalUrl: "https://bkash-verify.example.com/login",
      clientIdentifier: "unified-fusion-client",
    });

    expect(res.assessment.verdict).toBe("likely_scam");
    expect(res.versions.fusionPolicy).toBe("fusion-1.0.0");
    expect(res.versions.rules).toBe("rules-1.0.0");
    expect(res.versions.intelligence).toBe("intel-1.0.0");
    expect(res.componentStatus.intelligence).toBe("completed");
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
