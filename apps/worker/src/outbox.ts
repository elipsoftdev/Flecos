import { transaction, closePool } from "../../../packages/foundation/src/infrastructure/postgres.ts";
import { retryDelayMs } from "../../../packages/foundation/src/foundation/domain.ts";
import { readLocalConfig } from "../../../packages/foundation/src/config/local.ts";
import { setTimeout as sleep } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

export async function consumeOne(injectFailure = false, eventId?: string): Promise<boolean> {
  return transaction(async db => {
    const claim = await db.query<{ id: string; attempts: number }>(
      "SELECT id,attempts FROM foundation_outbox WHERE state='pending' AND available_at<=now() AND ($1::uuid IS NULL OR id=$1::uuid) ORDER BY available_at,id FOR UPDATE SKIP LOCKED LIMIT 1", [eventId ?? null]);
    const event = claim.rows[0];
    if (!event) return false;
    const attempt = event.attempts + 1;
    await db.query("SAVEPOINT delivery");
    try {
      // Local sink and acknowledgement share the transaction. No external message is sent.
      await db.query("INSERT INTO foundation_deliveries(event_id) VALUES($1) ON CONFLICT DO NOTHING", [event.id]);
      if (injectFailure) throw new Error("synthetic_failure_before_commit");
      await db.query("UPDATE foundation_outbox SET state='delivered',attempts=$1 WHERE id=$2", [attempt, event.id]);
    } catch {
      await db.query("ROLLBACK TO SAVEPOINT delivery");
      await db.query(
        "UPDATE foundation_outbox SET attempts=$1,state=CASE WHEN $1>=5 THEN 'review' ELSE 'pending' END,available_at=now()+($2 * interval '1 millisecond') WHERE id=$3",
        [attempt, retryDelayMs(attempt), event.id]);
    }
    await db.query("RELEASE SAVEPOINT delivery");
    return true;
  });
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  readLocalConfig(process.env);
  let stopping = false;
  process.on("SIGINT", () => { stopping = true; });
  process.on("SIGTERM", () => { stopping = true; });
  try {
    while (!stopping) {
      try {
        if (!await consumeOne()) await sleep(1000);
      } catch {
        console.error("foundation_worker_unavailable");
        await sleep(2000);
      }
    }
  } finally { await closePool(); }
}
