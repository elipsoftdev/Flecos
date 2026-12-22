import { createHash, randomUUID } from "node:crypto";
import { authorizeResource, FoundationError, parseCommand, validateKey } from "./domain.ts";
import { transaction } from "../infrastructure/postgres.ts";

export function tokenHash(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function executeFoundationCommand(token: string, keyInput: string | null, input: unknown) {
  if (!/^[a-f0-9]{64}$/.test(token)) throw new FoundationError(401, "unauthenticated");
  const key = validateKey(keyInput);
  const command = parseCommand(input);
  const fingerprint = tokenHash(JSON.stringify(command));
  return transaction(async db => {
    // Revalidate the session and object authorization on every attempt, including replay.
    const session = await db.query<{ actor_id: string; role: string }>(
      "SELECT actor_id, role FROM foundation_sessions WHERE token_hash=$1 AND revoked=false AND expires_at>now() FOR SHARE",
      [tokenHash(token)]);
    const actor = session.rows[0] ? { id: session.rows[0].actor_id, role: session.rows[0].role } : null;
    if (!actor) throw new FoundationError(401, "unauthenticated");
    if (actor.role !== "tester") throw new FoundationError(403, "forbidden");
    const resource = await db.query<{ owner_id: string; available: number }>(
      "SELECT owner_id, available FROM foundation_resources WHERE id=$1 FOR UPDATE", [command.resourceId]);
    if (!resource.rows[0]) throw new FoundationError(404, "resource_not_found");
    authorizeResource(actor, resource.rows[0].owner_id);
    const inserted = await db.query(
      "INSERT INTO foundation_commands(actor_id, action, key, fingerprint) VALUES($1,'reserve',$2,$3) ON CONFLICT DO NOTHING RETURNING key",
      [actor.id, key, fingerprint]);
    if (!inserted.rowCount) {
      const previous = await db.query<{ fingerprint: string; result: { id: string; remaining: number } }>(
        "SELECT fingerprint,result FROM foundation_commands WHERE actor_id=$1 AND action='reserve' AND key=$2",
        [actor.id, key]);
      const saved = previous.rows[0];
      if (!saved || saved.fingerprint !== fingerprint || !saved.result) throw new FoundationError(409, "idempotency_conflict");
      return saved.result;
    }
    if (resource.rows[0].available < command.units) throw new FoundationError(409, "insufficient_resource");
    const remaining = resource.rows[0].available - command.units;
    const id = randomUUID();
    const result = { id, remaining };
    await db.query("UPDATE foundation_resources SET available=$1 WHERE id=$2", [remaining, command.resourceId]);
    await db.query("INSERT INTO foundation_audit(id,actor_id,action,object_id,outcome) VALUES($1,$2,'reserve',$3,'applied')",
      [id, actor.id, command.resourceId]);
    await db.query("INSERT INTO foundation_outbox(id,command_id,state) VALUES($1,$2,'pending')", [randomUUID(), id]);
    await db.query("UPDATE foundation_commands SET result=$1::jsonb WHERE actor_id=$2 AND action='reserve' AND key=$3",
      [JSON.stringify(result), actor.id, key]);
    return result;
  });
}
