import assert from "node:assert";
import { test } from "node:test";

import {
  EventEmitter,
  EventEmitterAsyncResource,
} from "../../src/runtime/node/events.ts";

test("EventEmitter can be invoked without new", () => {
  const ee = EventEmitter();
  assert.ok(ee instanceof EventEmitter);

  let received;
  ee.on("ping", (val) => {
    received = val;
  });
  ee.emit("ping", 42);
  assert.strictEqual(received, 42);
});

test("EventEmitter.call(this) works for ES5-style subclasses", () => {
  function LegacyEmitter() {
    EventEmitter.call(this);
  }
  Object.setPrototypeOf(LegacyEmitter.prototype, EventEmitter.prototype);

  const ee = new LegacyEmitter();
  assert.ok(ee instanceof EventEmitter);

  let received;
  ee.on("data", (val) => {
    received = val;
  });
  ee.emit("data", "hello");
  assert.strictEqual(received, "hello");
});

test("EventEmitter still works with new, ES6 subclasses, and EventEmitterAsyncResource", () => {
  class SubEmitter extends EventEmitter {}
  const sub = new SubEmitter();
  assert.ok(sub instanceof EventEmitter);

  const ee = new EventEmitter();
  assert.ok(ee instanceof EventEmitter);

  const ar = new EventEmitterAsyncResource({ name: "test" });
  assert.ok(ar instanceof EventEmitter);
});
