import assert from "node:assert";
import { test } from "node:test";

import { EventEmitter, on } from "../../src/runtime/node/events.ts";

test("events.on() yields emitted events via async iteration", async () => {
  const ee = new EventEmitter();
  const ac = new AbortController();
  const iterator = on(ee, "data", { signal: ac.signal });

  ee.emit("data", "first");
  ee.emit("data", "second");

  const r1 = await iterator.next();
  assert.deepStrictEqual(r1, { value: ["first"], done: false });

  const r2 = await iterator.next();
  assert.deepStrictEqual(r2, { value: ["second"], done: false });

  await iterator.return();
});
