import assert from "node:assert/strict";
import { test } from "node:test";
import { editJavaCode } from "./java-indent.ts";

test("Tab в пустой строке ставит четыре пробела и не уходит из поля", () => {
  const edit = editJavaCode("int x;", 0, 0, "Tab", false);
  assert.deepEqual(edit, {
    value: "    int x;",
    selectionStart: 4,
    selectionEnd: 4,
  });
});

test("Tab доводит курсор до следующей позиции, кратной четырём", () => {
  const edit = editJavaCode("  int", 2, 2, "Tab", false);
  assert.equal(edit?.value, "    int");
  assert.equal(edit?.selectionStart, 4);
});

test("выделенные строки сдвигаются вместе, Shift+Tab возвращает их", () => {
  const source = "int a;\nint b;";
  const indented = editJavaCode(source, 0, source.length, "Tab", false);
  assert.equal(indented?.value, "    int a;\n    int b;");
  const back = editJavaCode(indented?.value ?? "", 0, indented?.value.length ?? 0, "Tab", true);
  assert.equal(back?.value, source);
});

test("Enter после скобки открывает новый уровень", () => {
  const source = "class Cat {";
  const edit = editJavaCode(source, source.length, source.length, "Enter", false);
  assert.equal(edit?.value, "class Cat {\n    ");
  assert.equal(edit?.selectionStart, edit?.value.length);
});

test("Enter между скобками оставляет закрывающую на прежнем уровне", () => {
  const source = "class Cat {\n}";
  const caret = source.indexOf("\n");
  const edit = editJavaCode(source, caret, caret, "Enter", false);
  assert.equal(edit?.value, "class Cat {\n    \n}");
  assert.equal(edit?.selectionStart, "class Cat {\n    ".length);
});

test("закрывающая скобка на пустой строке выравнивается по открывающей", () => {
  const source = "class Cat {\n        ";
  const edit = editJavaCode(source, source.length, source.length, "}", false);
  assert.equal(edit?.value, "class Cat {\n}");
  assert.equal(edit?.selectionStart, edit?.value.length);
});
