#!/usr/bin/env node
const { spawn } = require("node:child_process");
const path = require("node:path");

const packageDir = path.resolve(__dirname, "..");
const portArg = process.argv.find((arg) => arg.startsWith("--port="));
const portIndex = process.argv.indexOf("--port");
const port = portArg?.slice("--port=".length) || (portIndex >= 0 ? process.argv[portIndex + 1] : "5173");
const shouldOpen = !process.argv.includes("--no-open");

if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
  console.error("Usage: spek [--port <1-65535>]");
  process.exit(2);
}

const serverPath = path.join(packageDir, "app", "server", "index.ts");
const staticDir = path.join(packageDir, "app", "web");
const tsxPath = require.resolve("tsx");
const url = `http://127.0.0.1:${port}`;

console.log(`[spek] Starting Spek at ${url}`);
console.log(`[spek] Opening project: ${process.cwd()}`);
console.log("[spek] Press Ctrl+C to stop.");

if (shouldOpen) {
  const openBrowserWhenReady = async () => {
    for (let attempt = 0; attempt < 40; attempt += 1) {
      try {
        const response = await fetch(`${url}/api/fs/cwd`);
        if (response.ok) {
          const { default: open } = await import("open");
          await open(url);
          return;
        }
      } catch {}
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    console.warn(`[spek] Could not open a browser automatically. Visit ${url}`);
  };
  void openBrowserWhenReady();
}

const child = spawn(process.execPath, ["--import", tsxPath, serverPath], {
  cwd: process.cwd(),
  env: {
    ...process.env,
    PORT: port,
    SPEK_STATIC_DIR: staticDir,
    SPEK_PROJECT_DIR: process.cwd(),
  },
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error(`[spek] Failed to start: ${error.message}`);
  process.exitCode = 1;
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exitCode = code ?? 1;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}
