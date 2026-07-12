import assert from "node:assert/strict";
import test from "node:test";

import { createOrder } from "../after/create-order.js";

test("missing address returns the public validation error", () => {
  assert.deepEqual(createOrder({}), {
    status: 400,
    error: "address is required",
  });
});

test("blank address returns the public validation error", () => {
  assert.deepEqual(createOrder({ address: "   " }), {
    status: 400,
    error: "address is required",
  });
});

test("valid order is still created", () => {
  assert.deepEqual(createOrder({ address: "  10 Main Street  " }), {
    status: 201,
    body: { id: "order-1", address: "10 Main Street" },
  });
});
