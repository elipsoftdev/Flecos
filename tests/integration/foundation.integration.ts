import test from "node:test";
import assert from "node:assert/strict";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { readLocalConfig } from "../../packages/foundation/src/config/local.ts";
import { transaction, closePool } from "../../packages/foundation/src/infrastructure/postgres.ts";
import { executeFoundationCommand } from "../../packages/foundation/src/foundation/command-service.ts";
import { consumeOne } from "../../apps/worker/src/outbox.ts";

const config = readLocalConfig(process.env);
if (config.environment !== "test" || !/^flecos_test(?:_[a-z0-9]+)?$/.test(config.database))
  throw new Error("Integration tests require a dedicated flecos_test database.");

test("PostgreSQL: aislamiento, idempotencia, contención y outbox", async () => {
  const suffix = randomUUID();
  const actor = "test-" + suffix;
  const other = "other-" + suffix;
  const resource = "resource-" + suffix;
  const foreign = "foreign-" + suffix;
  const token = randomBytes(32).toString("hex");
  const hash = createHash("sha256").update(token).digest("hex");
  try {
    await transaction(async db => {
      await db.query("INSERT INTO foundation_sessions(token_hash,actor_id,role,expires_at) VALUES($1,$2,'tester',now()+interval '1 hour')", [hash, actor]);
      await db.query("INSERT INTO foundation_resources(id,owner_id,available) VALUES($1,$2,2),($3,$4,1)", [resource, actor, foreign, other]);
    });
    await assert.rejects(executeFoundationCommand(token, "foreign-key", { resourceId: foreign, units: 1 }),
      (e: unknown) => (e as { status?: number }).status === 404);
    const request = { resourceId: resource, units: 1 };
    const [first, replay] = await Promise.all([
      executeFoundationCommand(token, "same-key", request),
      executeFoundationCommand(token, "same-key", request)
    ]);
    assert.deepEqual(first, replay);
    await assert.rejects(executeFoundationCommand(token, "same-key", { resourceId: resource, units: 2 }),
      (e: unknown) => (e as { status?: number }).status === 409);
    const race = await Promise.allSettled([
      executeFoundationCommand(token, "race-key-a", request),
      executeFoundationCommand(token, "race-key-b", request)
    ]);
    assert.equal(race.filter(r => r.status === "fulfilled").length, 1);
    assert.equal(race.filter(r => r.status === "rejected").length, 1);
    await assert.rejects(transaction(async db => {
      await db.query("UPDATE foundation_resources SET available=10 WHERE id=$1", [resource]);
      throw new Error("injected_rollback");
    }));
    const state = await transaction(async db => {
      const r = await db.query<{ available: number }>("SELECT available FROM foundation_resources WHERE id=$1", [resource]);
      const events = await db.query<{ id: string }>("SELECT o.id FROM foundation_outbox o JOIN foundation_audit a ON a.id=o.command_id WHERE a.actor_id=$1", [actor]);
      return { available: r.rows[0].available, events: events.rows.map(x => x.id) };
    });
    assert.equal(state.available, 0);
    assert.equal(state.events.length, 2);
    assert.equal(await consumeOne(true, state.events[0]), true);
    const failed = await transaction(async db => db.query<{ state: string; attempts: number; delivered: boolean }>(
      "SELECT state,attempts,EXISTS(SELECT 1 FROM foundation_deliveries WHERE event_id=$1) delivered FROM foundation_outbox WHERE id=$1", [state.events[0]]));
    assert.deepEqual(failed.rows[0], { state: "pending", attempts: 1, delivered: false });
    assert.equal(await consumeOne(false, state.events[1]), true);
    assert.equal(await consumeOne(false, state.events[1]), false);
  } finally {
    try {
      await transaction(async db => {
        await db.query("DELETE FROM foundation_deliveries WHERE event_id IN (SELECT o.id FROM foundation_outbox o JOIN foundation_audit a ON a.id=o.command_id WHERE a.actor_id=$1)", [actor]);
        await db.query("DELETE FROM foundation_outbox WHERE command_id IN (SELECT id FROM foundation_audit WHERE actor_id=$1)", [actor]);
        await db.query("DELETE FROM foundation_commands WHERE actor_id=$1", [actor]);
        await db.query("DELETE FROM foundation_audit WHERE actor_id=$1", [actor]);
        await db.query("DELETE FROM foundation_resources WHERE id IN ($1,$2)", [resource, foreign]);
        await db.query("DELETE FROM foundation_sessions WHERE token_hash=$1", [hash]);
      });
    } finally { await closePool(); }
  }
});
