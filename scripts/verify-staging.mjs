#!/usr/bin/env node
/**
 * SAJAG Staging Environment & Live Deployment Verification Script.
 * Usage:
 *   node scripts/verify-staging.mjs              # validates staging env vars (reports missing names, never values)
 *   node scripts/verify-staging.mjs --url https://staging.example.vercel.app
 */

const args = process.argv.slice(2);
const urlIdx = args.indexOf("--url");
const targetUrl = urlIdx !== -1 ? args[urlIdx + 1] : undefined;

const MANDATORY_STAGING_VARS = [
  "DATABASE_URL",
  "DATABASE_URL_UNPOOLED",
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",
];

const OPTIONAL_OR_RECOMMENDED_VARS = [
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "RESEND_API_KEY",
  "SENTRY_DSN",
  "SENTRY_ENVIRONMENT",
];

function checkEnv() {
  const appEnv = process.env.APP_ENV ?? "local";
  const missing = MANDATORY_STAGING_VARS.filter((k) => !process.env[k]);
  const optionalMissing = OPTIONAL_OR_RECOMMENDED_VARS.filter(
    (k) => !process.env[k],
  );

  const authUrl = process.env.BETTER_AUTH_URL ?? "";
  const prodLeak =
    appEnv !== "production" && authUrl.includes("://sajag.org.bd");

  console.log(`APP_ENV=${appEnv}`);
  console.log(
    `Mandatory staging vars missing (${missing.length}): ${missing.join(", ") || "none"}`,
  );
  console.log(
    `Recommended/optional vars missing (${optionalMissing.length}): ${optionalMissing.join(", ") || "none"}`,
  );

  if (prodLeak) {
    console.error(
      "ERROR: Non-production APP_ENV is pointing BETTER_AUTH_URL at production sajag.org.bd",
    );
    process.exit(1);
  }

  if (missing.length > 0) {
    console.error(
      "BLOCKED: Mandatory staging variables are not configured in this shell.",
    );
    process.exit(2);
  }
}

async function checkLiveUrl(baseUrl) {
  const clean = baseUrl.replace(/\/+$/, "");
  if (!clean.startsWith("https://") && !clean.startsWith("http://localhost")) {
    console.error("ERROR: Staging target URL must use HTTPS.");
    process.exit(1);
  }

  const endpoints = [
    { path: "/api/v1/health", expectStatus: 200 },
    { path: "/api/v1/health/ready", expectStatus: 200 },
    { path: "/api/v1/status", expectStatus: 200 },
    { path: "/api/v1/intelligence", expectStatus: 200 },
  ];

  for (const ep of endpoints) {
    const res = await fetch(`${clean}${ep.path}`, {
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });
    const cacheCtrl = res.headers.get("cache-control") ?? "";
    const xfo = res.headers.get("x-frame-options") ?? "";
    console.log(
      `${ep.path} -> HTTP ${res.status} (cache-control="${cacheCtrl}", x-frame-options="${xfo}")`,
    );
    if (res.status !== ep.expectStatus) {
      console.error(
        `FAILED: Expected ${ep.expectStatus} for ${ep.path}, got ${res.status}`,
      );
      process.exit(3);
    }
    if (!cacheCtrl.includes("no-store")) {
      console.error(`FAILED: Missing Cache-Control: no-store on ${ep.path}`);
      process.exit(3);
    }
  }

  const adminRes = await fetch(`${clean}/admin`, {
    redirect: "manual",
    signal: AbortSignal.timeout(8000),
  });
  console.log(`/admin (unauthenticated) -> HTTP ${adminRes.status}`);
  if (![302, 303, 307, 401, 403].includes(adminRes.status)) {
    console.error(
      `FAILED: Unauthenticated /admin returned unexpected status ${adminRes.status}`,
    );
    process.exit(3);
  }
  console.log("LIVE_STAGING_VERIFICATION_PASSED");
}

if (targetUrl) {
  await checkLiveUrl(targetUrl);
} else {
  checkEnv();
}
