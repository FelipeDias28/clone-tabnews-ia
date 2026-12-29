import { expect, test, vi } from "vitest";

test("quebras propositais", () => {
  const naoUsada = 1;
  vi.fn();
  [].forEach((item) => expect(item).toBe(1));
});
