import { ApiClientError, apiRequest } from "@/lib/api/client";
import { normaliseMessagePreserveSignals } from "@/lib/security/pii-redactor";

export type MessageSubmissionOutcome =
  | { status: "engine_pending"; message: string }
  | { status: "completed"; analysisId: string };

/**
 * Typed frontend submission boundary for POST /api/v1/analyze/message.
 * Never fabricates verdicts when the backend returns 501 DETECTION_ENGINE_PENDING.
 */
export async function submitMessageCheck(
  rawText: string,
  signal?: AbortSignal,
): Promise<MessageSubmissionOutcome> {
  const text = normaliseMessagePreserveSignals(rawText);

  try {
    const data = await apiRequest<{ analysis_id: string }>(
      "/api/v1/analyze/message",
      {
        method: "POST",
        body: { text },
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
