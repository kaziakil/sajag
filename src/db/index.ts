import "server-only";

import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { parseServerEnv } from "@/config/env";
import * as schema from "./schema";

let cachedPool: { url: string; pool: Pool } | null = null;

/**
 * Returns a Drizzle ORM client backed by Neon serverless Pool driver.
 * Supports interactive transactions (`db.transaction(...)`) and pooled connections.
 * Throws explicitly if DATABASE_URL is not configured.
 */
export function getDb() {
  const { DATABASE_URL } = parseServerEnv();
  if (!DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not configured. Set it in .env.local or Vercel Environment Variables.",
    );
  }

  if (!cachedPool || cachedPool.url !== DATABASE_URL) {
    cachedPool = {
      url: DATABASE_URL,
      pool: new Pool({
        connectionString: DATABASE_URL,
        max: 10,
        connectionTimeoutMillis: 5000,
        idleTimeoutMillis: 10000,
      }),
    };
  }

  return drizzle({ client: cachedPool.pool, schema });
}

export type SajagDb = ReturnType<typeof getDb>;
