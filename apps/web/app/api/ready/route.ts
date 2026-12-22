import { getPool } from "../../../../../packages/foundation/src/infrastructure/postgres.ts";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const result = await getPool().query("SELECT version FROM foundation_migrations WHERE version=1");
    if (!result.rowCount) throw new Error("migration_missing");
    return Response.json({ status: "ready" }, { headers });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503, headers });
  }
}
