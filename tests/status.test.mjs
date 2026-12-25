import { expect, test } from "vitest";

test("GET /api/v1/status retorna o status do banco", async () => {
  const res = await fetch("http://localhost:3001/api/v1/status");
  expect(res.status).toBe(200);

  const body = await res.json();
  expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);
  expect(body.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    opened_connections: 1,
  });
});

test("GET /api/v1/status responde", async () => {
  await fetch("http://localhost:3001/api/v1/status");
});
