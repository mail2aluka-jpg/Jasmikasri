import { spawn } from "node:child_process";

const isWin = process.platform === "win32";
const npxCmd = isWin ? "npx.cmd" : "npx";
const nextCmd = isWin ? "npx.cmd" : "npx";

const watcher = spawn(npxCmd, ["tsx", "scripts/generate-assets.ts", "--watch"], {
  stdio: "inherit",
  shell: isWin,
});

const nextDev = spawn(nextCmd, ["next", "dev"], {
  stdio: "inherit",
  shell: isWin,
});

function shutdown(signal) {
  watcher.kill(signal);
  nextDev.kill(signal);
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

nextDev.on("exit", (code) => {
  watcher.kill();
  process.exit(code ?? 0);
});
