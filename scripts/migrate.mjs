import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { transaction, closePool } from "../packages/foundation/src/infrastructure/postgres.ts";

const sql = await readFile(new URL("../migrations/001_foundation.up.sql", import.meta.url), "utf8");
const checksum = createHash("sha256").update(sql).digest("hex");
try {
  await transaction(async db => {
    await db.query("SELECT pg_advisory_xact_lock(736201001)");
    await db.query("CREATE TABLE IF NOT EXISTS foundation_migrations (version integer PRIMARY KEY, checksum text NOT NULL)");
    const old = await db.query("SELECT checksum FROM foundation_migrations WHERE version=1");
    if (old.rows[0]) {
      if (old.rows[0].checksum !== checksum) throw new Error("migration_checksum_mismatch");
      return;
    }
    await db.query(sql);
    await db.query("INSERT INTO foundation_migrations(version,checksum) VALUES(1,$1)", [checksum]);
  });
  console.log("Migration 001 verified");
} catch {
  console.error("Migration failed. Check isolated database configuration and migration checksum.");
  process.exitCode = 1;
} finally { await closePool(); }
