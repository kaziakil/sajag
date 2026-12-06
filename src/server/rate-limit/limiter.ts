import "server-only";

import { parseServerEnv } from "@/config/env";

export type RateLimitPolicyKey =
  "analyze_message" | "analyze_url" | "reports" | "feedback" | "admin";

export interface RateLimitPolicy {
  limit: number;
  windowSeconds: number;
}

export const RATE_LIMIT_POLICIES: Record<RateLimitPolicyKey, RateLimitPolicy> =
  {
    analyze_message: { limit: 20, windowSeconds: 60 },
    analyze_url: { limit: 20, windowSeconds: 60 },
    reports: { limit: 5, windowSeconds: 300 },
    feedback: { limit: 15, windowSeconds: 60 },
    admin: { limit: 60, windowSeconds: 60 },
  };

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  resetSeconds: number;
  mode: "upstash" | "unconfigured_bypass";
}

/**
 * Checks rate limit via Upstash Redis REST API when configured.
 * Fails safely in local/unconfigured environments without crashing public routes.
 */
export async function checkRateLimit(
  policyKey: RateLimitPolicyKey,
  identifier: string,
): Promise<RateLimitDecision> {
  const env = parseServerEnv();
  const policy = RATE_LIMIT_POLICIES[policyKey];

  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) {
    return {
      allowed: true,
      remaining: policy.limit,
      resetSeconds: policy.windowSeconds,
      mode: "unconfigured_bypass",
    };
  }

  const bucket = Math.floor(Date.now() / (policy.windowSeconds * 1000));
  const key = `sajag:rl:${policyKey}:${identifier}:${bucket}`;

  try {
    const res = await fetch(
      `${env.UPSTASH_REDIS_REST_URL}/incr/${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
        },
        cache: "no-store",
      },
    );

    if (!res.ok) {
      return {
        allowed: true,
        remaining: policy.limit,
        resetSeconds: policy.windowSeconds,
        mode: "unconfigured_bypass",
      };
    }

    const body = (await res.json()) as { result?: number };
    const count = body.result ?? 1;

    if (count === 1) {
      await fetch(
        `${env.UPSTASH_REDIS_REST_URL}/expire/${encodeURIComponent(key)}/${policy.windowSeconds}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
          },
          cache: "no-store",
        },
      ).catch(() => {});
    }

    return {
      allowed: count <= policy.limit,
      remaining: Math.max(0, policy.limit - count),
      resetSeconds: policy.windowSeconds,
      mode: "upstash",
    };
  } catch {
    return {
      allowed: true,
      remaining: policy.limit,
      resetSeconds: policy.windowSeconds,
      mode: "unconfigured_bypass",
    };
  }
}
