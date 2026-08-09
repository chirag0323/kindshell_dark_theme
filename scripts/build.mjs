import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

// Some Windows + Node 24 installations reject Next's native SWC addon even
// when it is correctly installed. Use Next's official WASM binding locally;
// non-Windows deployments retain the faster native compiler.
const env = { ...process.env };
if (process.platform === "win32") {
  env.NEXT_TEST_WASM_DIR = resolve("node_modules/@next/swc-wasm-nodejs");
}

const nextCli = resolve("node_modules/next/dist/bin/next");
const command = process.argv[2] || "build";
const result = spawnSync(process.execPath, [nextCli, command, ...process.argv.slice(3)], { env, stdio: "inherit" });
process.exit(result.status ?? 1);
