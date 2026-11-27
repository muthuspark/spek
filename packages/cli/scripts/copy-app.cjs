const fs = require("node:fs");
const path = require("node:path");

const cliDir = path.resolve(__dirname, "..");
const rootDir = path.resolve(cliDir, "../..");
const appDir = path.join(cliDir, "app");

fs.rmSync(appDir, { recursive: true, force: true });
fs.mkdirSync(path.join(appDir, "server"), { recursive: true });
fs.cpSync(path.join(rootDir, "packages/web/dist"), path.join(appDir, "web"), { recursive: true });
fs.cpSync(path.join(rootDir, "packages/web/server"), path.join(appDir, "server"), {
  recursive: true,
  filter: (source) => !source.endsWith(".map"),
});

console.log("[spek] Packed web assets and API server.");
