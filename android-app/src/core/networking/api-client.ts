import { ENV, assertHttpsApiUrl } from "@/core/config/env";
import type { VerdictCategory } from "@/core/design-system/tokens";
import { getStoredSessionToken } from "@/core/security/secure-session";

export class MobileApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "MobileApiError";
  }
}

export interface AnalysisAssessmentResponse {
  analysisId: string;
  inputType: "message" | "url";
  verdict: VerdictCategory;
  shortExplanation?: string;
  explanationBn?: string;
  explanationEn?: string;
  evidence?: Array<{
    id: string;
    title: string;
    detail: string;
    severity: string;
  }>;
  recommendedActions?: string[];
  limitations?: string[];
  createdAt?: string;
}

export interface PublicAlertItem {
  id: string;
  titleBn: string;
  titleEn: string;
  category: string;
  summaryBn: string;
  summaryEn: string;
  publishedAt: string;
  verificationStatus: string;
}

export interface AwarenessPayload {
  articles: Array<{
    id: string;
    slug: string;
    titleBn: string;
    titleEn: string;
    summaryBn: string;
    summaryEn: string;
    category: string;
    contentType: string;
  }>;
  quizzes: Array<{
    id: string;
    questionBn: string;
    questionEn: string;
  }>;
  glossary: Array<{
    term: string;
    definitionBn: string;
    definitionEn: string;
  }>;
  faqs: Array<{
    id: string;
    questionBn: string;
    questionEn: string;
    answerBn: string;
    answerEn: string;
  }>;
}

export interface ReportSubmissionPayload {
  category: string;
  channel: string;
  description: string;
  suspiciousUrl?: string;
  claimedOrganisation?: string;
  requestedMoneyOrSecret?: boolean;
  alreadyAffected?: boolean;
  analysisRefId?: string;
  consentModeration: true;
  consentResearch?: boolean;
}

export class SajagApiClient {
  private readonly baseUrl: string;
  private readonly fetchImpl: typeof fetch;

  constructor(
    baseUrl: string = ENV.apiBaseUrl,
    fetchImpl: typeof fetch = fetch,
  ) {
    this.baseUrl = assertHttpsApiUrl(baseUrl);
    this.fetchImpl = fetchImpl;
  }

  private async request<T>(
    path: string,
    init: RequestInit & { authenticated?: boolean; idempotencyKey?: string } = {},
  ): Promise<T> {
    const headers: Record<string, string> = {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.idempotencyKey ? { "Idempotency-Key": init.idempotencyKey } : {}),
    };

    if (init.authenticated) {
      const token = await getStoredSessionToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ENV.requestTimeoutMs);

    try {
      const res = await this.fetchImpl(`${this.baseUrl}${path}`, {
        ...init,
        headers: { ...headers, ...(init.headers as Record<string, string> | undefined) },
        signal: controller.signal,
      });

      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; data?: T; error?: { code?: string; message?: string } }
        | null;

      if (!res.ok || !json || json.ok === false) {
        throw new MobileApiError(
          res.status,
          json?.error?.code ?? "REQUEST_FAILED",
          json?.error?.message ?? `Request failed with status ${res.status}`,
        );
      }

      return (json.data ?? json) as T;
    } catch (err) {
      if (err instanceof MobileApiError) throw err;
      throw new MobileApiError(
        0,
        "NETWORK_ERROR",
        err instanceof Error ? err.message : "Network connection failed",
      );
    } finally {
      clearTimeout(timer);
    }
  }

  analyzeMessage(text: string, idempotencyKey?: string) {
    return this.request<AnalysisAssessmentResponse>("/api/v1/analyze/message", {
      method: "POST",
      body: JSON.stringify({ text }),
      idempotencyKey,
    });
  }

  analyzeUrl(url: string, idempotencyKey?: string) {
    return this.request<AnalysisAssessmentResponse>("/api/v1/analyze/url", {
      method: "POST",
      body: JSON.stringify({ url }),
      idempotencyKey,
    });
  }

  getResultById(id: string) {
    return this.request<AnalysisAssessmentResponse>(
      `/api/v1/results/${encodeURIComponent(id)}`,
      { method: "GET" },
    );
  }

  submitReport(payload: ReportSubmissionPayload, idempotencyKey?: string) {
    return this.request<{ reportId: string; status: string }>("/api/v1/reports", {
      method: "POST",
      body: JSON.stringify(payload),
      idempotencyKey,
    });
  }

  getPublicAlerts(query?: string) {
    const qs = query ? `?q=${encodeURIComponent(query)}` : "";
    return this.request<{ alerts: PublicAlertItem[] }>(`/api/v1/intelligence${qs}`, {
      method: "GET",
    });
  }

  getPublishedAwareness(query?: string) {
    const qs = query ? `?q=${encodeURIComponent(query)}` : "";
    return this.request<AwarenessPayload>(`/api/v1/awareness${qs}`, {
      method: "GET",
    });
  }

  getDashboardOverview() {
    return this.request<{
      profile: { displayName: string; preferredLanguage: "bn" | "en" };
      counts: { history: number; reports: number; saved: number; unreadNotifications: number };
    }>("/api/v1/dashboard/overview", {
      method: "GET",
      authenticated: true,
    });
  }
}
