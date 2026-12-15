import { test } from "node:test";
import assert from "node:assert/strict";
import { first, resize, report } from "../src/rules.ts";
const base = {
  service: "lime",
  capacity: 5,
  assigned: 2,
  created_at: "2026-01-01",
  seq: 2,
};
test("FIFO and seq", () => {
  const a = [
    { ...base, created_at: "2026-01-02", seq: 0 },
    base,
    { ...base, seq: 1 },
    { ...base, paused: true, seq: 0 },
  ];
  assert.equal(first(a, "lime").seq, 1);
});
test("capacity", () => {
  const i = { ...base };
  for (const n of [0, 1, 51, 2.2]) assert.throws(() => resize(i, n));
  resize(i, 50);
  resize(i, 2);
  assert.equal(first([i], "lime"), undefined);
});
test("three distinct reporters", () => {
  const i = { ...base, paused: false },
    s = new Set();
  report(i, s, "a");
  assert.throws(() => report(i, s, "a"));
  report(i, s, "b");
  assert.equal(i.paused, false);
  report(i, s, "c");
  assert.ok(i.paused);
});
