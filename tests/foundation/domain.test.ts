import test from "node:test";
import assert from "node:assert/strict";
import { authorizeResource, parseCommand, validateKey, reachesHalf, retryDelayMs } from "../../packages/foundation/src/foundation/domain.ts";
import { readLocalConfig } from "../../packages/foundation/src/config/local.ts";

test("validación estricta de comandos", () => {
  assert.deepEqual(parseCommand({ resourceId: "a", units: 2 }), { resourceId: "a", units: 2 });
  for (const bad of [null, [], { resourceId: "a", units: 0 }, { resourceId: "a", units: 1.5 }, { resourceId: "a", units: 1, role: "admin" }])
    assert.throws(() => parseCommand(bad));
});
test("autorización por rol y propietario", () => {
  assert.doesNotThrow(() => authorizeResource({ id: "a", role: "tester" }, "a"));
  assert.throws(() => authorizeResource(null, "a"));
  assert.throws(() => authorizeResource({ id: "a", role: "workshop" }, "a"));
  assert.throws(() => authorizeResource({ id: "b", role: "tester" }, "a"));
});
test("claves de idempotencia", () => {
  assert.equal(validateKey("test-key-1"), "test-key-1");
  for (const key of [null, "", "a", "a b c d e"]) assert.throws(() => validateKey(key));
});
test("umbral exacto con total impar", () => {
  assert.equal(reachesHalf(2n, 5n), false);
  assert.equal(reachesHalf(3n, 5n), true);
  assert.equal(reachesHalf(25n, 50n), true);
  assert.throws(() => reachesHalf(0n, 0n));
});
test("reintentos acotados", () => {
  assert.equal(retryDelayMs(1), 1000);
  assert.equal(retryDelayMs(20), 60000);
  assert.throws(() => retryDelayMs(0));
});
test("configuración local cerrada por defecto", () => {
  const env = { FLECOS_ENV: "test", PGHOST: "127.0.0.1", PGDATABASE: "flecos_test", PGUSER: "test", PGPASSWORD: "synthetic" };
  assert.equal(readLocalConfig(env).enabled, false);
  assert.throws(() => readLocalConfig({ ...env, FLECOS_ENV: "production" }));
  assert.throws(() => readLocalConfig({ ...env, PGHOST: "remote.example" }));
  assert.throws(() => readLocalConfig({ ...env, PGDATABASE: "production" }));
});


test("staging de Coolify no habilita el endpoint sintético", () => {
  const env = { FLECOS_ENV: "staging", PGHOST: "db", PGPORT: "5432", PGDATABASE: "flecos_staging",
    PGUSER: "flecos_staging", PGPASSWORD: "synthetic", FLECOS_FOUNDATION_ENABLED: "true" };
  assert.equal(readLocalConfig(env).enabled, false);
  assert.throws(() => readLocalConfig({ ...env, PGHOST: "remote.example" }));
  assert.throws(() => readLocalConfig({ ...env, PGDATABASE: "flecos_local" }));
});
