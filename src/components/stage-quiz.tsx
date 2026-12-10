"use client";

import { useState, useSyncExternalStore } from "react";
import { JavaCodeArea } from "@/components/java-code-area";
import { Button } from "@/components/ui/button";
import { markSolved, useProgress } from "@/components/progress-store";
import { checkTask } from "@/content/task-checks";
import { questionCorrect, questionsFor, type Question } from "@/content/quiz";
import { cn } from "@/lib/utils";

const EMPTY = "";
const listeners = new Map<string, Set<() => void>>();
const drafts = new Map<string, string>();

function storageKey(taskId: string) {
  return `na-polyah-task:${taskId}`;
}

function readDraft(taskId: string) {
  const cached = drafts.get(taskId);
  if (cached != null) {
    return cached;
  }
  if (typeof window === "undefined") {
    return EMPTY;
  }
  try {
    const stored = localStorage.getItem(storageKey(taskId)) ?? EMPTY;
    drafts.set(taskId, stored);
    return stored;
  } catch {
    drafts.set(taskId, EMPTY);
    return EMPTY;
  }
}

function writeDraft(taskId: string, value: string) {
  drafts.set(taskId, value);
  try {
    localStorage.setItem(storageKey(taskId), value);
  } catch {
    // Черновик останется до перезагрузки.
  }
  for (const listener of listeners.get(taskId) ?? []) {
    listener();
  }
}

function subscribe(taskId: string, listener: () => void) {
  const set = listeners.get(taskId) ?? new Set();
  set.add(listener);
  listeners.set(taskId, set);
  return () => set.delete(listener);
}

export function StageQuiz({ stageId }: { stageId: string }) {
  const questions = questionsFor(stageId);
  const progress = useProgress();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  if (questions.length === 0) {
    return null;
  }
  const solved = progress.solved.includes(stageId);
  const revoked = progress.revoked[stageId];
  const passed = checked && questions.every((question) => questionCorrect(question, answerOf(question, answers)));

  function submit() {
    const ok = questions.every((question) => questionCorrect(question, answerOf(question, answers)));
    setChecked(true);
    if (ok) {
      markSolved(stageId);
    }
  }

  return (
    <section className="mb-9 max-w-2xl rounded-xl border border-border bg-card/80 p-4 sm:p-5">
      <h3 className="font-serif text-2xl">Проверка этапа</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Ответь на вопросы{questions.some((question) => question.kind === "code") ? " и собери решение" : ""}. Когда всё сойдётся, в меню слева появится галочка.
      </p>
      {solved ? (
        <p className="mt-3 text-sm font-medium text-primary">Этап отмечен решённым.</p>
      ) : null}
      {revoked && !solved ? (
        <p className="mt-3 text-sm leading-6">
          Экзамен снял галочку. Вопрос, который не сошёлся: {revoked}
        </p>
      ) : null}
      <div className="mt-4 space-y-5">
        {questions.map((question, index) => (
          <QuestionFields
            key={question.id}
            index={index}
            question={question}
            answer={answerOf(question, answers)}
            checked={checked}
            onChange={(value) => {
              setAnswers((current) => ({ ...current, [question.id]: value }));
              setChecked(false);
            }}
          />
        ))}
      </div>
      <Button type="button" className="mt-5 h-9" onClick={submit}>
        Проверить этап
      </Button>
      <div className="mt-4" aria-live="polite">
        {checked ? (
          <p className={cn("text-sm font-medium", passed ? "text-primary" : "text-foreground")}>
            {passed ? "Этап решён. Галочка стоит в меню слева." : "Пока не сходится. Галочка не ставится."}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">Результата пока нет.</p>
        )}
      </div>
    </section>
  );
}

function answerOf(question: Question, answers: Record<string, string>) {
  if (question.kind === "code") {
    return readDraft(question.taskId);
  }
  return answers[question.id] ?? "";
}

function QuestionFields({
  index,
  question,
  answer,
  checked,
  onChange,
}: {
  index: number;
  question: Question;
  answer: string;
  checked: boolean;
  onChange: (value: string) => void;
}) {
  const ok = checked && questionCorrect(question, answer);
  return (
    <fieldset>
      <legend className="text-base leading-7">
        {index + 1}. {question.prompt}
      </legend>
      {question.kind === "choice" ? (
        <div className="mt-2 space-y-2">
          {question.options.map((option, optionIndex) => {
            const value = String(optionIndex);
            const selected = answer === value;
            const right = checked && optionIndex === question.answer;
            return (
              <label key={option} className="flex items-start gap-2 text-sm leading-6">
                <input
                  type="radio"
                  name={question.id}
                  value={value}
                  checked={selected}
                  className="mt-1"
                  onChange={() => onChange(value)}
                />
                <span>
                  {option}
                  {right ? <span className="text-muted-foreground"> — верный ответ</span> : null}
                </span>
              </label>
            );
          })}
        </div>
      ) : question.kind === "code" ? (
        <CodeAnswer taskId={question.taskId} checked={checked} onChange={onChange} />
      ) : null}
      {checked ? (
        <p className={cn("mt-2 text-sm leading-6", ok ? "text-primary" : "text-foreground")}>
          {ok ? "Сходится." : `Пока нет. ${question.why}`}
        </p>
      ) : null}
    </fieldset>
  );
}

function CodeAnswer({
  taskId,
  checked,
  onChange,
}: {
  taskId: string;
  checked: boolean;
  onChange: (value: string) => void;
}) {
  const draft = useSyncExternalStore(
    (listener) => subscribe(taskId, listener),
    () => readDraft(taskId),
    () => EMPTY,
  );
  const checks = checkTask(taskId, draft) ?? [];
  return (
    <div className="mt-2">
      <ul className="space-y-1">
        {checks.map((item) => (
          <li key={item.id} className="flex gap-2 text-sm leading-6">
            <span className={checked && item.ok ? "text-primary" : "text-muted-foreground"} aria-hidden>
              {checked ? (item.ok ? "✓" : "–") : "·"}
            </span>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
      <label htmlFor={`${taskId}-stage-code`} className="sr-only">
        Решение на Java
      </label>
      <JavaCodeArea
        id={`${taskId}-stage-code`}
        value={draft}
        placeholder="Вставь сюда Java-код"
        className="mt-3 min-h-40"
        onChange={(value) => {
          writeDraft(taskId, value);
          onChange(value);
        }}
      />
    </div>
  );
}
