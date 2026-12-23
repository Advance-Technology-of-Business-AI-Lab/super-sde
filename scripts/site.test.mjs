import { test } from "node:test";
import assert from "node:assert/strict";
import { Ledger } from "../src/ledger.ts";
import { rows, principles } from "../src/data.ts";
test("reuse preserves one order", () => {
  const ledger = new Ledger();
  assert.equal(ledger.retry(false), "K1");
  assert.equal(ledger.attempts, 2);
  assert.equal(ledger.keys.size, 1);
});
test("fresh key duplicates the order", () => {
  const ledger = new Ledger();
  assert.equal(ledger.retry(true), "K2");
  assert.equal(ledger.keys.size, 2);
});
test("eight complete bilingual domains", () => {
  assert.equal(rows.length, 8);
  for (const row of rows) {
    assert.equal(row.length, 14);
    assert.ok(row.every(Boolean));
    assert.equal(new URL(row[11]).protocol, "https:");
  }
});
test("six paired principles", () => {
  assert.equal(principles.length, 6);
  assert.ok(principles.every((x) => x.length === 4));
});
