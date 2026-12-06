// @vitest-environment node
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

vi.mock("server-only", () => ({}));

import {
  canTransition,
  assertValidTransition,
} from "@/server/analysis/lifecycle";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import { GET as getAnalysisStatus } from "@/app/api/v1/analysis/[id]/status/route";
import { GET as getAnalysisResult } from "@/app/api/v1/results/[id]/route";

describe("Analysis Lifecycle State Machine", () => {
  it("allows valid forward transitions", () => {
    expect(canTransition("received", "validating")).toBe(true);
    expect(canTransition("validating", "preprocessing")).toBe(true);
    expect(canTransition("preprocessing", "awaiting_engine")).toBe(true);
    expect(canTransition("awaiting_engine", "processing")).toBe(true);
    expect(canTransition("processing", "completed")).toBe(true);
  });

  it("rejects invalid backward or skipped transitions", () => {
    expect(canTransition("received", "completed")).toBe(false);
    expect(canTransition("completed", "received")).toBe(false);
    expect(canTransition("awaiting_engine", "validating")).toBe(false);
    expect(() => assertValidTransition("received", "completed")).toThrow(
      /Invalid analysis lifecycle transition/,
    );
  });
});

describe("Unified Analysis Orchestrator", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it("orchestrates message analysis without external network calls", async () => {
    const result = await orchestrateAnalysis({
      inputType: "message",
      text: "আপনার বিকাশ পিন পাঠান এখনি http://fake-bkash.xyz",
      clientIdentifier: "test-client-msg-1",
    });

    expect(result.inputType).toBe("message");
    expect(result.lifecycleState).toBe("completed");
    expect(result.engineStatus).toBe("rule_verdict_active");
    expect(result.analysisId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
    expect(result.correlationId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
    expect(result.processingTimeMs).toBeGreaterThanOrEqual(0);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("orchestrates url analysis without SSRF or outbound fetch", async () => {
    const result = await orchestrateAnalysis({
      inputType: "url",
      originalUrl: "https://bkash-verify.example.com/login?token=123",
      canonicalUrl: "https://bkash-verify.example.com/login?token=123",
      clientIdentifier: "test-client-url-1",
    });

    expect(result.inputType).toBe("url");
    expect(result.lifecycleState).toBe("completed");
    expect(result.engineStatus).toBe("rule_verdict_active");
    expect(result.analysisId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe("Analysis Status & Result Retrieval Endpoints", () => {
  it("returns 400 VALIDATION_ERROR on invalid UUID for /status", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/v1/analysis/not-a-uuid/status",
    );
    const res = await getAnalysisStatus(req, {
      params: Promise.resolve({ id: "not-a-uuid" }),
    });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("returns 503 SERVICE_UNAVAILABLE on valid UUID for /status when DB is unconfigured", async () => {
    const validUuid = "550e8400-e29b-41d4-a716-446655440000";
    const req = new NextRequest(
      `http://localhost:3000/api/v1/analysis/${validUuid}/status`,
    );
    const res = await getAnalysisStatus(req, {
      params: Promise.resolve({ id: validUuid }),
    });
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe("SERVICE_UNAVAILABLE");
  });

  it("returns 400 VALIDATION_ERROR on invalid UUID for /results", async () => {
    const req = new NextRequest("http://localhost:3000/api/v1/results/bad-id");
    const res = await getAnalysisResult(req, {
      params: Promise.resolve({ id: "bad-id" }),
    });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("returns 503 SERVICE_UNAVAILABLE on valid UUID for /results when DB is unconfigured", async () => {
    const validUuid = "550e8400-e29b-41d4-a716-446655440000";
    const req = new NextRequest(
      `http://localhost:3000/api/v1/results/${validUuid}`,
    );
    const res = await getAnalysisResult(req, {
      params: Promise.resolve({ id: validUuid }),
    });
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe("SERVICE_UNAVAILABLE");
  });
});
