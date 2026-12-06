import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { parseServerEnv } from "@/config/env";
import * as schema from "./schema";

/**
 * Returns a Drizzle ORM client backed by Neon serverless HTTP driver.
 * Throws explicitly if DATABASE_URL is not configured.
 */
export function getDb() {
  const { DATABASE_URL } = parseServerEnv();
  if (!DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not configured. Set it in .env.local or Vercel Environment Variables.",
    );
  }
  const sql = neon(DATABASE_URL);
  return drizzle({ client: sql, schema });
}
