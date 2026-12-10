import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { checkTask } from "./task-checks.ts";
import {
  EXAM_SIZE,
  buildExam,
  examQuestionsFor,
  examScore,
  failedStages,
  formatMultiAnswer,
  parseMultiAnswer,
  questionById,
  questionCorrect,
  questionsFor,
  withoutFailed,
} from "./quiz.ts";

function stageIds() {
  const files = [
    "part1-front.ts",
    "part1-tasks.ts",
    "part1-rest.ts",
    "part2-front.ts",
    "part2-rest.ts",
    "hints.ts",
  ];
  const ids: string[] = [];
  for (const file of files) {
    const text = readFileSync(new URL(`./${file}`, import.meta.url), "utf8");
    for (const match of text.matchAll(/^ {2,4}id: "([^"]+)",\n {2,4}group:/gm)) {
      ids.push(match[1]);
    }
  }
  return [...new Set(ids)];
}

test("у каждого этапа есть свои вопросы, и ссылки не битые", () => {
  const seen = new Set<string>();
  const hints = stageIds();
  assert.ok(hints.length >= 30);
  for (const hint of hints.map((id) => ({ id }))) {
    const questions = questionsFor(hint.id);
    assert.ok(questions.length >= 3, hint.id);
    for (const question of questions) {
      assert.equal(question.stageId, hint.id);
      assert.equal(seen.has(question.id), false);
      seen.add(question.id);
      assert.equal(questionById(question.id)?.id, question.id);
      if (question.kind === "choice") {
        assert.ok(question.answer >= 0 && question.answer < question.options.length);
      } else if (question.kind === "code") {
        assert.ok(checkTask(question.taskId, ""));
      }
    }
  }
});

test("у каждого этапа есть отдельный экзаменационный пул multi", () => {
  const seen = new Set<string>();
  let emptyOk = 0;
  let multiOk = 0;
  for (const hintId of stageIds()) {
    const questions = examQuestionsFor(hintId);
    assert.ok(questions.length >= 6, hintId);
    for (const question of questions) {
      assert.equal(question.stageId, hintId);
      assert.equal(question.id.startsWith("exam-"), true, question.id);
      assert.equal(question.kind, "multi");
      assert.equal(seen.has(question.id), false);
      seen.add(question.id);
      assert.equal(questionById(question.id)?.id, question.id);
      if (question.kind === "multi") {
        assert.equal(question.options.length, 6, question.id);
        for (const index of question.answers) {
          assert.ok(index >= 0 && index < question.options.length, question.id);
        }
        if (question.answers.length === 0) {
          emptyOk += 1;
        }
        if (question.answers.length > 1) {
          multiOk += 1;
        }
      }
    }
  }
  assert.ok(emptyOk > 0);
  assert.ok(multiOk > 0);
});

test("экзамен не содержит поле кода и только multi", () => {
  for (const hintId of stageIds()) {
    assert.equal(
      examQuestionsFor(hintId).every((question) => question.kind === "multi"),
      true,
      hintId,
    );
  }
  for (let seed = 1; seed <= 20; seed += 1) {
    const exam = buildExam(stageIds(), seed);
    assert.equal(exam.every((question) => question.kind === "multi"), true);
    assert.equal(
      exam.every((question) => question.kind === "multi" && question.options.length === 6),
      true,
    );
  }
});

test("экзамен не повторяет формулировки из «проверь себя»", () => {
  for (const hintId of stageIds()) {
    const stagePrompts = new Set(
      questionsFor(hintId)
        .filter((question) => question.kind === "choice")
        .map((question) => question.prompt),
    );
    for (const question of examQuestionsFor(hintId)) {
      assert.equal(stagePrompts.has(question.prompt), false, `${question.id}: ${question.prompt}`);
    }
  }
});

test("экзамен стабилен по seed и берёт около EXAM_SIZE из пула", () => {
  const first = buildExam(["oop", "jdk", "gc"], 7);
  const again = buildExam(["gc", "oop", "jdk"], 7);
  assert.deepEqual(
    first.map((question) => question.id),
    again.map((question) => question.id),
  );
  const available =
    examQuestionsFor("oop").length + examQuestionsFor("jdk").length + examQuestionsFor("gc").length;
  assert.equal(first.length, Math.min(EXAM_SIZE, available));
  assert.deepEqual(
    [...new Set(first.map((question) => question.stageId))].sort(),
    ["gc", "jdk", "oop"],
  );
  assert.deepEqual(buildExam([], 1), []);
  assert.equal(first.every((question) => question.id.startsWith("exam-")), true);
});

test("экзамен по всем главам не зависит от галочек и около 30 вопросов", () => {
  const all = stageIds();
  const exam = buildExam(all, 11);
  assert.equal(exam.length, EXAM_SIZE);
  assert.ok(new Set(exam.map((question) => question.stageId)).size > 10);
});

test("другой seed может выбрать другой набор", () => {
  const ids = new Set<string>();
  for (let seed = 1; seed <= 40; seed += 1) {
    const exam = buildExam(stageIds().filter((id) => id.startsWith("p2-")), seed);
    ids.add(exam.map((question) => question.id).join("|"));
  }
  assert.ok(ids.size > 1);
});

test("экзамены части 1, части 2 и общий не пересекают чужие главы", () => {
  const all = stageIds();
  const part2 = all.filter((id) => id.startsWith("p2-"));
  const part1 = all.filter((id) => !id.startsWith("p2-"));
  assert.ok(part1.length > 0);
  assert.ok(part2.length > 0);

  const exam1 = buildExam(part1, 19);
  const exam2 = buildExam(part2, 19);
  const examAll = buildExam(all, 19);

  assert.equal(exam1.length, EXAM_SIZE);
  assert.equal(exam2.length, EXAM_SIZE);
  assert.equal(examAll.length, EXAM_SIZE);
  assert.equal(exam1.every((question) => !question.stageId.startsWith("p2-")), true);
  assert.equal(exam2.every((question) => question.stageId.startsWith("p2-")), true);
  assert.ok(examAll.some((question) => question.stageId.startsWith("p2-")));
  assert.ok(examAll.some((question) => !question.stageId.startsWith("p2-")));
});

test("провал на экзамене снимает только этот этап", () => {
  const exam = buildExam(["oop", "jdk"], 3);
  const answers: Record<string, string> = {};
  for (const question of exam) {
    if (question.kind === "multi" && question.stageId === "oop") {
      answers[question.id] = formatMultiAnswer(question.answers);
    } else {
      answers[question.id] = "";
    }
  }
  const failed = failedStages(exam, answers);
  assert.deepEqual(failed, ["jdk"]);
  assert.deepEqual(withoutFailed(["jdk", "oop", "gc"], failed), ["oop", "gc"]);
});

test("оценка экзамена по стобалльной шкале", () => {
  const exam = buildExam(["oop", "jdk", "gc", "primitives", "wrappers"], 5);
  assert.equal(exam.length, EXAM_SIZE);
  const perfect: Record<string, string> = {};
  for (const question of exam) {
    assert.equal(question.kind, "multi");
    if (question.kind === "multi") {
      perfect[question.id] = formatMultiAnswer(question.answers);
    }
  }
  assert.equal(examScore(exam, perfect), 100);
  const blankScore = examScore(exam, {});
  const emptyCorrect = exam.filter(
    (question) => question.kind === "multi" && question.answers.length === 0,
  ).length;
  assert.equal(blankScore, Math.round((100 * emptyCorrect) / exam.length));
  const needsPick = exam.find((question) => question.kind === "multi" && question.answers.length > 0);
  assert.ok(needsPick);
  if (needsPick?.kind === "multi") {
    const one: Record<string, string> = {
      [needsPick.id]: formatMultiAnswer(needsPick.answers),
    };
    assert.equal(examScore([needsPick], one), 100);
    assert.equal(
      examScore(exam, one),
      Math.round((100 * (1 + emptyCorrect)) / exam.length),
    );
  }
});

test("multi: пустой ответ верен только если верных вариантов нет", () => {
  const withEmpty = examQuestionsFor("task-structure").find(
    (question) => question.kind === "multi" && question.answers.length === 0,
  );
  assert.ok(withEmpty);
  if (withEmpty?.kind === "multi") {
    assert.equal(questionCorrect(withEmpty, ""), true);
    assert.equal(questionCorrect(withEmpty, "0"), false);
  }
  const withAnswers = examQuestionsFor("task-structure").find(
    (question) => question.kind === "multi" && question.answers.length > 0,
  );
  assert.ok(withAnswers);
  if (withAnswers?.kind === "multi") {
    assert.equal(questionCorrect(withAnswers, ""), false);
    assert.equal(questionCorrect(withAnswers, formatMultiAnswer(withAnswers.answers)), true);
  }
});

test("parse/format multi answer стабильны", () => {
  assert.deepEqual(parseMultiAnswer(""), []);
  assert.deepEqual(parseMultiAnswer("2,0,2"), [0, 2]);
  assert.equal(formatMultiAnswer([2, 0, 2]), "0,2");
});

test("вопрос понятен без текста этапа и не подменяет соседний факт", () => {
  const banned = [
    /в этой задач/i,
    /для этого блока/i,
    /в конспекте/i,
    /чем это отлич/i,
    /делает то же/i,
    /здесь различ/i,
    /на старте/i,
    /откуда здесь/i,
    /чем цикл for в java отличается/i,
  ];
  for (const hintId of stageIds()) {
    for (const question of [...questionsFor(hintId), ...examQuestionsFor(hintId)]) {
      if (question.kind === "code") {
        continue;
      }
      for (const pattern of banned) {
        assert.equal(pattern.test(question.prompt), false, `${question.id}: ${question.prompt}`);
      }
    }
  }
  const loop = questionById("task-if-3");
  assert.equal(loop?.kind, "choice");
  if (loop?.kind === "choice") {
    assert.match(loop.prompt, /numbers/);
    assert.match(loop.options[loop.answer], /for \(int n : numbers\)/);
    assert.equal(/C#/.test(loop.prompt), false);
  }
});

test("проверочный и экзаменационный вопрос не спрашивают C#", () => {
  for (const hintId of stageIds()) {
    for (const question of [...questionsFor(hintId), ...examQuestionsFor(hintId)]) {
      if (question.kind === "code") {
        continue;
      }
      const text = [question.prompt, question.why, ...question.options].join("\n");
      assert.equal(/C#|шарп/i.test(text), false, question.id);
    }
  }
});

test("пустой выбор не считается верным нулевым вариантом у stage choice", () => {
  const question = questionsFor("oop")[0];
  assert.equal(question.kind === "choice" && question.answer === 0, false);
  assert.equal(questionCorrect(question, ""), false);
});
