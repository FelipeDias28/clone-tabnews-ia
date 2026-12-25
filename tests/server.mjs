import { spawn } from "node:child_process";

export async function setup() {
  process.loadEnvFile(".env.development");

  const server = spawn("npx", ["next", "start", "-p", "3001"], {
    detached: true,
    stdio: "ignore",
  });

  for (let i = 0; i < 50; i++) {
    try {
      await fetch("http://localhost:3001");
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  return () => process.kill(-server.pid);
}
