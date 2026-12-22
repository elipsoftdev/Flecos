import { readFile } from "node:fs/promises";
import { transaction, closePool } from "../packages/foundation/src/infrastructure/postgres.ts";
import { readLocalConfig } from "../packages/foundation/src/config/local.ts";

const c = readLocalConfig(process.env);
if (c.environment !== "test" || !/^flecos_test(?:_[a-z0-9]+)?$/.test(c.database) ||
    !process.argv.includes("--confirm-local-rollback")) {
  console.error("Rollback permitido solo en una base flecos_test con confirmación explícita.");
  process.exit(1);
}
try {
  const sql = await readFile(new URL("../migrations/001_foundation.down.sql", import.meta.url), "utf8");
  await transaction(async db => {
    await db.query("SELECT pg_advisory_xact_lock(736201001)");
    await db.query(sql);
    await db.query("DELETE FROM foundation_migrations WHERE version=1");
  });
  console.log("Rollback 001 aplicado en base de prueba.");
} catch {
  console.error("Rollback failed.");
  process.exitCode = 1;
} finally { await closePool(); }
