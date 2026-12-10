import assert from "node:assert/strict";
import { test } from "node:test";
import { samePooledString } from "./string-pool.ts";

test("литерал и intern делят один объект", () => {
  assert.equal(samePooledString("literal", "literal"), true);
  assert.equal(samePooledString("literal", "intern"), true);
  assert.equal(samePooledString("intern", "intern"), true);
});

test("new String всегда другой объект", () => {
  assert.equal(samePooledString("literal", "new"), false);
  assert.equal(samePooledString("new", "new"), false);
  assert.equal(samePooledString("intern", "new"), false);
});
