import { ApiClientError, apiRequest } from "@/lib/api/client";

export type UrlSubmissionOutcome =
  | { status: "engine_pending"; message: string }
  | { status: "completed"; analysisId: string };

/**
 * Typed frontend submission boundary for POST /api/v1/analyze/url.
 * Never fabricates verdicts or fetches submitted URLs from the browser.
 */
export async function submitUrlCheck(
  rawUrl: string,
  signal?: AbortSignal,
): Promise<UrlSubmissionOutcome> {
  try {
    const data = await apiRequest<{ analysis_id: string }>(
      "/api/v1/analyze/url",
      {
        method: "POST",
        body: { url: rawUrl.trim() },
        signal,
      },
    );
    return { status: "completed", analysisId: data.analysis_id };
  } catch (err) {
    if (err instanceof ApiClientError && err.code === "DETECTION_ENGINE_PENDING") {
      return { status: "engine_pending", message: err.message };
    }
    throw err;
  }
}
