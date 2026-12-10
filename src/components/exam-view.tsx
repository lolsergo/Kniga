"use client";

import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { revokeStages, useProgress } from "@/components/progress-store";
import { hints } from "@/content/hints";
import {
  EXAM_SIZE,
  buildExam,
  examScore,
  formatMultiAnswer,
  parseMultiAnswer,
  questionById,
  questionCorrect,
  type MultiQuestion,
} from "@/content/quiz";
import { cn } from "@/lib/utils";

export type ExamScope = "part1" | "part2" | "all";

type Attempt = {
  scope: ExamScope;
  ids: string[];
  answers: Record<string, string>;
  submitted: boolean;
};

const STORAGE_KEY = "na-polyah-exam";
const PART2_GROUP = "Java, часть 2";
const listeners = new Set<() => void>();
let snapshot: Attempt | null = null;
let snapshotRaw: string | null = null;

const titles = new Map(hints.map((hint) => [hint.id, hint.title]));

const scopeLabels: Record<ExamScope, string> = {
  part1: "Java, часть 1",
  part2: "Java, часть 2",
  all: "Все главы",
};

function isExamScope(value: unknown): value is ExamScope {
  return value === "part1" || value === "part2" || value === "all";
}

function stageIdsFor(scope: ExamScope) {
  if (scope === "all") {
    return hints.map((hint) => hint.id);
  }
  if (scope === "part2") {
    return hints.filter((hint) => hint.group === PART2_GROUP).map((hint) => hint.id);
  }
  return hints.filter((hint) => hint.group !== PART2_GROUP).map((hint) => hint.id);
}

function expectedQuestionCount(_scope: ExamScope) {
  return EXAM_SIZE;
}

function parse(raw: string | null): Attempt | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return null;
    }
    const record = parsed as {
      scope?: unknown;
      ids?: unknown;
      answers?: unknown;
      submitted?: unknown;
    };
    if (!Array.isArray(record.ids) || !record.ids.every((id) => typeof id === "string")) {
      return null;
    }
    if (!isExamScope(record.scope)) {
      return null;
    }
    const answers: Record<string, string> = {};
    if (record.answers && typeof record.answers === "object") {
      for (const [key, value] of Object.entries(record.answers)) {
        if (typeof value === "string") {
          answers[key] = value;
        }
      }
    }
    return {
      scope: record.scope,
      ids: record.ids,
      answers,
      submitted: record.submitted === true,
    };
  } catch {
    return null;
  }
}

function readAttempt() {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === snapshotRaw) {
      return snapshot;
    }
    snapshotRaw = raw;
    snapshot = parse(raw);
    return snapshot;
  } catch {
    return null;
  }
}

function writeAttempt(next: Attempt | null) {
  const raw = next ? JSON.stringify(next) : "";
  if (next) {
    localStorage.setItem(STORAGE_KEY, raw);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
  snapshotRaw = next ? raw : null;
  snapshot = next;
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function useAttempt() {
  return useSyncExternalStore(subscribe, readAttempt, () => null);
}

export function ExamView() {
  const progress = useProgress();
  const attempt = useAttempt();
  const [scopeDraft, setScopeDraft] = useState<ExamScope>("all");
  const questions = (attempt?.ids ?? [])
    .map((id) => questionById(id))
    .filter((question): question is MultiQuestion => question?.kind === "multi");
  const solvedCount = progress.solved.length;
  const activeScope = attempt?.scope ?? scopeDraft;
  const plannedCount = expectedQuestionCount(activeScope);

  function start(scope: ExamScope) {
    const exam = buildExam(stageIdsFor(scope), Date.now());
    try {
      writeAttempt({
        scope,
        ids: exam.map((question) => question.id),
        answers: {},
        submitted: false,
      });
    } catch {
      // Набор не сохранится, но на экране его тоже не будет.
    }
  }

  function setSingleOption(id: string, optionIndex: number) {
    if (!attempt || attempt.submitted) {
      return;
    }
    try {
      writeAttempt({
        ...attempt,
        answers: {
          ...attempt.answers,
          [id]: formatMultiAnswer([optionIndex]),
        },
      });
    } catch {
      // Ответ останется до перезагрузки.
    }
  }

  function toggleOption(id: string, optionIndex: number) {
    if (!attempt || attempt.submitted) {
      return;
    }
    const selected = new Set(parseMultiAnswer(attempt.answers[id] ?? ""));
    if (selected.has(optionIndex)) {
      selected.delete(optionIndex);
    } else {
      selected.add(optionIndex);
    }
    try {
      writeAttempt({
        ...attempt,
        answers: {
          ...attempt.answers,
          [id]: formatMultiAnswer([...selected]),
        },
      });
    } catch {
      // Ответ останется до перезагрузки.
    }
  }

  function submit() {
    if (!attempt || attempt.submitted) {
      return;
    }
    const failed = questions.filter(
      (question) => !questionCorrect(question, attempt.answers[question.id] ?? ""),
    );
    revokeStages(failed.map((question) => ({ stageId: question.stageId, reason: question.prompt })));
    try {
      writeAttempt({ ...attempt, submitted: true });
    } catch {
      // Снятие галочек уже записано отдельно.
    }
  }

  return (
    <article>
      <p className="text-xs tracking-[0.16em] text-primary uppercase">{scopeLabels[activeScope]}</p>
      <h2 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">Экзамен</h2>
      <p className="mt-4 max-w-2xl text-lg leading-8">
        Около {EXAM_SIZE} вопросов из большого пула выбранного объёма (часть 1, часть 2 или всё сразу).
        Вариантов шесть. Если верный один — обычный выбор; если несколько или ни одного — отмечайте
        чекбоксами все подходящие (или ничего). Поле кода не нужно. Набор каждый раз другой и не зависит от
        галочек. В конце — оценка из 100. Ошибка снимает галочку главы, если она была.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        В меню отмечено {solvedCount} из {hints.length}. В этом наборе вопросов:{" "}
        {attempt ? questions.length : plannedCount}.
      </p>
      <div className="mt-6 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm">
          <span className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Режим</span>
          <select
            className="h-9 min-w-[16rem] rounded-md border border-border bg-card px-2"
            value={scopeDraft}
            onChange={(event) => setScopeDraft(event.target.value as ExamScope)}
          >
            <option value="part1">Java, часть 1</option>
            <option value="part2">Java, часть 2</option>
            <option value="all">Общий — части 1 и 2</option>
          </select>
        </label>
        <Button type="button" className="h-9" onClick={() => start(scopeDraft)}>
          {attempt ? "Другой набор" : "Собрать экзамен"}
        </Button>
      </div>
      {attempt && questions.length > 0 ? (
        <div className="mt-8 max-w-2xl space-y-6">
          {questions.map((question, index) => (
            <ExamItem
              key={question.id}
              index={index}
              question={question}
              answer={attempt.answers[question.id] ?? ""}
              submitted={attempt.submitted}
              onSelect={(optionIndex) => setSingleOption(question.id, optionIndex)}
              onToggle={(optionIndex) => toggleOption(question.id, optionIndex)}
            />
          ))}
          {attempt.submitted ? (
            <ExamResult questions={questions} answers={attempt.answers} />
          ) : (
            <Button type="button" className="h-9" onClick={submit}>
              Сдать экзамен
            </Button>
          )}
        </div>
      ) : null}
    </article>
  );
}

function ExamItem({
  index,
  question,
  answer,
  submitted,
  onSelect,
  onToggle,
}: {
  index: number;
  question: MultiQuestion;
  answer: string;
  submitted: boolean;
  onSelect: (optionIndex: number) => void;
  onToggle: (optionIndex: number) => void;
}) {
  const ok = submitted && questionCorrect(question, answer);
  const title = titles.get(question.stageId) ?? question.stageId;
  const selected = new Set(parseMultiAnswer(answer));
  const expected = new Set(question.answers);
  const single = question.answers.length === 1;
  return (
    <fieldset className="rounded-xl border border-border bg-card/80 p-4" disabled={submitted}>
      <legend className="px-1 text-xs tracking-[0.14em] text-muted-foreground uppercase">
        {title}
      </legend>
      <p className="text-base leading-7">
        {index + 1}. {question.prompt}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        {single ? "Выберите один вариант." : "Отметьте все верные варианты — или ничего."}
      </p>
      <div className="mt-3 space-y-2">
        {question.options.map((option, optionIndex) => {
          const right = submitted && expected.has(optionIndex);
          const picked = selected.has(optionIndex);
          return (
            <label key={`${question.id}-${optionIndex}`} className="flex items-start gap-2 text-sm leading-6">
              <input
                type={single ? "radio" : "checkbox"}
                name={single ? question.id : `${question.id}-${optionIndex}`}
                checked={picked}
                className="mt-1"
                onChange={() => (single ? onSelect(optionIndex) : onToggle(optionIndex))}
              />
              <span>
                {option}
                {right ? <span className="text-muted-foreground"> — верный вариант</span> : null}
              </span>
            </label>
          );
        })}
      </div>
      {submitted ? (
        <p className={cn("mt-3 text-sm leading-6", ok ? "text-primary" : "text-foreground")}>
          {ok
            ? "Сходится, галочка этапа на месте."
            : `Не сошлось, галочка снята. ${question.why}${
                expected.size === 0 ? " Верный выбор — ничего не отмечать." : ""
              }`}
        </p>
      ) : null}
    </fieldset>
  );
}

function ExamResult({
  questions,
  answers,
}: {
  questions: MultiQuestion[];
  answers: Record<string, string>;
}) {
  const score = examScore(questions, answers);
  const failed = questions.filter((question) => !questionCorrect(question, answers[question.id] ?? ""));
  const names = [...new Set(failed.map((question) => titles.get(question.stageId) ?? question.stageId))];
  return (
    <div aria-live="polite" className="space-y-2">
      <p className="font-serif text-3xl tracking-tight">
        Оценка: <span className={score === 100 ? "text-primary" : undefined}>{score}</span> из 100
      </p>
      <p className={cn("text-sm font-medium", failed.length === 0 ? "text-primary" : "text-foreground")}>
        {failed.length === 0
          ? "Все вопросы сошлись. Галочки на месте."
          : `Сняты галочки: ${names.join(", ")}. Эти этапы нужно пройти ещё раз.`}
      </p>
    </div>
  );
}
