import { expect, test } from "vitest";

const url = "http://localhost:3001";

test("home retorna 200 e mostra 'Em Construção'", async () => {
  const res = await fetch(url);
  expect(res.status).toBe(200);
  expect(await res.text()).toContain("<h1>Em Construção</h1>");
});

test("rota inexistente retorna 404", async () => {
  const res = await fetch(`${url}/nao-existe`);
  expect(res.status).toBe(404);
});
