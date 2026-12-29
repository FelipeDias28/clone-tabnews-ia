import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: "./tests/server.mjs",
    expect: { requireAssertions: true },
  },
});
