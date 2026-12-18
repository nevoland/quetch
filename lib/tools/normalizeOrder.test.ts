import { expect, test } from "vitest";

import { normalizeOrder } from "./normalizeOrder.js";

test("normalizes order", () => {
  expect(normalizeOrder<{ a: any }>("a")).toEqual({
    descending: false,
    field: "a",
  });
  expect(normalizeOrder<{ a: any }>({ field: "a" })).toEqual({
    field: "a",
  });
});
