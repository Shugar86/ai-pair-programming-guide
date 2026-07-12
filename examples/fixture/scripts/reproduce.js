import assert from "node:assert/strict";

import { createOrder as createBefore } from "../before/create-order.js";
import { createOrder as createAfter } from "../after/create-order.js";

const before = createBefore({});
const after = createAfter({});

assert.equal(before.status, 500, "the fixture no longer reproduces the original bug");
assert.deepEqual(after, {
  status: 400,
  error: "address is required",
});

console.log(`before: ${before.status}; after: ${after.status} (${after.error})`);
