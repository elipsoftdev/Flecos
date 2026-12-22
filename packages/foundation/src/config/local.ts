import { FoundationError } from "../foundation/domain.ts";

export type LocalConfig = {
  environment: "development" | "test" | "staging";
  enabled: boolean;
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
};

export function readLocalConfig(env: Readonly<Record<string, string | undefined>>): LocalConfig {
  const environment = env.FLECOS_ENV;
  const host = env.PGHOST || "127.0.0.1";
  const database = env.PGDATABASE || "";
  const user = env.PGUSER || "";
  const password = env.PGPASSWORD || "";
  const port = Number(env.PGPORT || "5432");
  const validTarget = environment === "staging"
    ? host === "db" && database === "flecos_staging" && port === 5432
    : (environment === "development" || environment === "test") &&
      ["127.0.0.1", "localhost", "db"].includes(host) &&
      /^flecos_(local|test)(_[a-z0-9]+)?$/.test(database);
  if (!validTarget || !user || !password || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new FoundationError(503, "invalid_local_configuration");
  }
  return { environment: environment as LocalConfig["environment"],
    enabled: environment !== "staging" && env.FLECOS_FOUNDATION_ENABLED === "true",
    host, port, database, user, password };
}
