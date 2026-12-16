import assert from "node:assert";
import { test } from "node:test";

import { promisify } from "../../src/runtime/node/internal/util/promisify.ts";

test("promisify.custom uses the globally shared Node.js symbol", () => {
  assert.strictEqual(
    promisify.custom,
    Symbol.for("nodejs.util.promisify.custom"),
  );
});

test("promisify honors Symbol.for('nodejs.util.promisify.custom')", async () => {
  function operation(value, callback) {
    callback(null, `callback:${value}`);
  }
  operation[Symbol.for("nodejs.util.promisify.custom")] = async (value) =>
    `custom:${value}`;

  const result = await promisify(operation)("input");
  assert.strictEqual(result, "custom:input");
});

test("promisify works with native setTimeout custom promisify", async () => {
  const sleep = promisify(setTimeout);
  const result = await sleep(1, "done");
  assert.strictEqual(result, "done");
});
