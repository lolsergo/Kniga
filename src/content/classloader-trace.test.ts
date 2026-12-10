import assert from "node:assert/strict";
import { test } from "node:test";
import { traceClass } from "./classloader-trace.ts";

function trace(name: string) {
  const result = traceClass(name);
  if (!result.ok) {
    assert.fail(result.error || "пустой ввод");
  }
  return result.trace;
}

test("String поднимается до Bootstrap", () => {
  const result = trace("String");
  assert.equal(result.fqn, "java.lang.String");
  assert.equal(result.owner, "bootstrap");
  assert.deepEqual(
    result.steps.map((step) => step.outcome),
    ["delegate", "delegate", "hit"],
  );
});

test("ArrayList и HashMap тоже из java.base", () => {
  assert.equal(trace("ArrayList").owner, "bootstrap");
  assert.equal(trace("HashMap").fqn, "java.util.HashMap");
  assert.equal(trace("java.util.ArrayList").owner, "bootstrap");
});

test("java.sql находит Platform на обратном пути", () => {
  const result = trace("java.sql.Connection");
  assert.equal(result.owner, "platform");
  assert.deepEqual(
    result.steps.map((step) => [step.loader, step.outcome]),
    [
      ["application", "delegate"],
      ["platform", "delegate"],
      ["bootstrap", "miss"],
      ["platform", "hit"],
    ],
  );
});

test("класс приложения доходит до Application", () => {
  const result = trace("com.company.User");
  assert.equal(result.owner, "application");
  assert.equal(result.steps.at(-1)?.outcome, "hit");
  assert.equal(result.steps.at(-1)?.loader, "application");
  assert.equal(result.steps.length, 5);
});

test("Spring и короткое имя User остаются у Application", () => {
  assert.equal(
    trace("org.springframework.boot.SpringApplication").owner,
    "application",
  );
  assert.equal(trace("User").owner, "application");
});

test("исключения из java.base не достаются Bootstrap", () => {
  assert.equal(trace("java.util.logging.Logger").owner, "platform");
  assert.equal(trace("java.net.http.HttpClient").owner, "platform");
  assert.equal(trace("java.net.URI").owner, "bootstrap");
});

test("пустое имя и мусор не рисуют цепочку", () => {
  assert.equal(traceClass("   ").ok, false);
  const broken = traceClass("не класс");
  assert.equal(broken.ok, false);
});
