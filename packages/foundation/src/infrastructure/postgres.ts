import pg from "pg";
import type { PoolClient } from "pg";
import { readLocalConfig } from "../config/local.ts";

let pool: InstanceType<typeof pg.Pool> | undefined;
export function getPool() {
  if (!pool) {
    const c = readLocalConfig(process.env);
    pool = new pg.Pool({ host: c.host, port: c.port, database: c.database, user: c.user,
      password: c.password, max: 8, connectionTimeoutMillis: 3000, idleTimeoutMillis: 10000 });
  }
  return pool;
}

export async function transaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch { /* preserve the original error */ }
    throw error;
  } finally { client.release(); }
}

export async function closePool() {
  if (pool) { await pool.end(); pool = undefined; }
}
