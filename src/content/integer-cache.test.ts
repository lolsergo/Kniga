import assert from "node:assert/strict";
import { test } from "node:test";
import { compareAutoboxed, integerCacheHit } from "./integer-cache.ts";

test("кэш Integer закрывает -128..127", () => {
  assert.equal(integerCacheHit(-128), true);
  assert.equal(integerCacheHit(127), true);
  assert.equal(integerCacheHit(-129), false);
  assert.equal(integerCacheHit(128), false);
  assert.equal(integerCacheHit(100.5), false);
});

test("== истинен только для равных значений из кэша", () => {
  assert.deepEqual(compareAutoboxed(100, 100), {
    equalValue: true,
    sameReference: true,
  });
  assert.deepEqual(compareAutoboxed(200, 200), {
    equalValue: true,
    sameReference: false,
  });
  assert.deepEqual(compareAutoboxed(-129, -129), {
    equalValue: true,
    sameReference: false,
  });
  assert.deepEqual(compareAutoboxed(100, 200), {
    equalValue: false,
    sameReference: false,
  });
});
