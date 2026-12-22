import { createHash } from "node:crypto";
import { transaction, closePool } from "../packages/foundation/src/infrastructure/postgres.ts";
import { readLocalConfig } from "../packages/foundation/src/config/local.ts";

const config = readLocalConfig(process.env);
const token = process.env.FLECOS_TEST_TOKEN || "";
if (!config.enabled || !/^[a-f0-9]{64}$/.test(token)) {
  console.error("Se requiere habilitar fundación local y proporcionar un token sintético de 32 bytes en hexadecimal.");
  process.exit(1);
}
try {
  const hash = createHash("sha256").update(token).digest("hex");
  await transaction(async db => {
    await db.query("INSERT INTO foundation_sessions(token_hash,actor_id,role,expires_at) VALUES($1,'tester-a','tester',now()+interval '1 hour') ON CONFLICT(token_hash) DO UPDATE SET expires_at=EXCLUDED.expires_at,revoked=false", [hash]);
    await db.query("INSERT INTO foundation_resources(id,owner_id,available) VALUES('resource-a','tester-a',2) ON CONFLICT DO NOTHING");
    await db.query("INSERT INTO foundation_resources(id,owner_id,available) VALUES('resource-b','tester-b',2) ON CONFLICT DO NOTHING");
  });
  console.log("Datos sintéticos preparados. Token no registrado en salida.");
} catch {
  console.error("No se pudieron preparar los datos sintéticos.");
  process.exitCode = 1;
} finally { await closePool(); }
