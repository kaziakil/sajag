#!/usr/bin/env node
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!(key in process.env)) process.env[key] = val;
  }
}

loadEnvLocal();

const appEnv = process.env.APP_ENV;
const nodeEnv = process.env.NODE_ENV;
const dbUrl = process.env.DATABASE_URL ?? "";
const baseUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

if (nodeEnv === "production" || (appEnv && appEnv !== "local")) {
  console.error("Refusing to seed local auth outside local development.");
  process.exit(1);
}

let parsedDb;
try {
  parsedDb = new URL(dbUrl);
} catch {
  console.error("Invalid or missing DATABASE_URL in .env.local.");
  process.exit(1);
}

if (!["localhost", "127.0.0.1"].includes(parsedDb.hostname)) {
  console.error(
    `Refusing to seed non-local database host: ${parsedDb.hostname}`,
  );
  process.exit(1);
}

const password =
  process.env.SAJAG_SEED_PASSWORD || randomBytes(12).toString("base64url");

const accounts = [
  {
    email: "user@sajag.local",
    name: "Local Test User",
    role: "authenticated_user",
    requireMfa: false,
  },
  {
    email: "moderator@sajag.local",
    name: "Local Test Moderator",
    role: "moderator",
    requireMfa: true,
  },
  {
    email: "admin@sajag.local",
    name: "Local Test Admin",
    role: "admin",
    requireMfa: true,
  },
];

const pool = new pg.Pool({ connectionString: dbUrl });

try {
  const backupCodesOut = {};
  const totpSecretsOut = {};

  for (const acct of accounts) {
    // Reset existing local test account cleanly so ephemeral password & MFA codes are always fresh
    await pool.query('DELETE FROM "user" WHERE email = $1', [acct.email]);

    const signUpRes = await fetch(`${baseUrl}/api/auth/sign-up/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: baseUrl },
      body: JSON.stringify({
        email: acct.email,
        password,
        name: acct.name,
      }),
    });
    if (!signUpRes.ok) {
      throw new Error(
        `Failed to sign up ${acct.email}: ${signUpRes.status} ${await signUpRes.text()}`,
      );
    }

    if (acct.requireMfa) {
      const signInRes = await fetch(`${baseUrl}/api/auth/sign-in/email`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Origin: baseUrl },
        body: JSON.stringify({ email: acct.email, password }),
      });
      if (!signInRes.ok) {
        throw new Error(
          `Failed to sign in ${acct.email} for 2FA enrollment: ${signInRes.status}`,
        );
      }
      const rawCookies = signInRes.headers.getSetCookie?.() ?? [];
      const cookieHeader = rawCookies
        .map((c) => c.split(";")[0])
        .filter(Boolean)
        .join("; ");

      const enableRes = await fetch(`${baseUrl}/api/auth/two-factor/enable`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: baseUrl,
          Cookie: cookieHeader,
        },
        body: JSON.stringify({ password }),
      });
      if (!enableRes.ok) {
        throw new Error(
          `Failed to enable 2FA for ${acct.email}: ${enableRes.status} ${await enableRes.text()}`,
        );
      }
      const enableData = await enableRes.json();
      if (Array.isArray(enableData.backupCodes) && enableData.backupCodes[0]) {
        backupCodesOut[acct.email] = enableData.backupCodes[0];
      }
      if (typeof enableData.totpURI === "string") {
        try {
          const uri = new URL(enableData.totpURI);
          const secret = uri.searchParams.get("secret");
          if (secret) totpSecretsOut[acct.email] = secret;
        } catch {
          // Ignore malformed URI
        }
      }
    }

    await pool.query(
      'UPDATE "user" SET role = $1, two_factor_enabled = $2, email_verified = true WHERE email = $3',
      [acct.role, acct.requireMfa, acct.email],
    );
    if (acct.requireMfa) {
      await pool.query(
        'UPDATE two_factor SET verified = true WHERE user_id = (SELECT id FROM "user" WHERE email = $1)',
        [acct.email],
      );
    }
  }

  console.log("Local development auth accounts ready:");
  for (const acct of accounts) {
    console.log(
      `  - ${acct.email} (role=${acct.role}, mfa=${acct.requireMfa})`,
    );
  }
  if (process.env.SAJAG_SEED_JSON === "1") {
    console.log(
      `SEED_JSON:${JSON.stringify({ backupCodes: backupCodesOut, totpSecrets: totpSecretsOut })}`,
    );
  } else if (!process.env.SAJAG_SEED_PASSWORD) {
    console.log(`Ephemeral session password: ${password}`);
  }
} finally {
  await pool.end();
}
