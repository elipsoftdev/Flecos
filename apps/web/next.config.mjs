import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
const config = {
  poweredByHeader: false,
  reactStrictMode: true,
  outputFileTracingRoot: resolve(fileURLToPath(new URL("../..", import.meta.url)))
};
export default config;