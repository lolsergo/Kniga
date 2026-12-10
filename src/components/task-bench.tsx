"use client";

import { useState, useSyncExternalStore } from "react";
import { JavaCodeArea } from "@/components/java-code-area";
import { Button } from "@/components/ui/button";
import { checkTask, taskAssignments } from "@/content/task-checks";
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
    // Черновик останется до перезагрузки страницы.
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

export function TaskBench({ taskId }: { taskId: string }) {
  const draft = useSyncExternalStore(
    (listener) => subscribe(taskId, listener),
    () => readDraft(taskId),
    () => EMPTY,
  );
  const [checkedText, setCheckedText] = useState<string | null>(null);
  const assignment = taskAssignments[taskId];
  const preview = checkTask(taskId, "");
  const checks = checkedText == null ? null : checkTask(taskId, checkedText);
  const shown = checks ?? preview ?? [];
  const stale = checks != null && checkedText !== draft;
  const passed = checks?.every((item) => item.ok) ?? false;
  const emptySubmit = checks != null && draft.trim() === "";

  return (
    <div className="mt-4 max-w-2xl rounded-xl border border-border bg-card/80 p-4 sm:p-5">
      <h3 className="font-serif text-xl">Проверь себя</h3>
      <p className="mt-2 text-base leading-7">{assignment}</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Напиши это в поле и нажми «Проверить». Код не запускается: отмечаются пункты ниже.
      </p>
      <ul className="mt-3 space-y-2">
        {shown.map((check) => (
          <li key={check.id} className="flex gap-2 text-sm leading-6">
            <span
              className={checks && check.ok ? "text-primary" : "text-muted-foreground"}
              aria-hidden
            >
              {checks ? (check.ok ? "✓" : "–") : "·"}
            </span>
            <span>{check.label}</span>
          </li>
        ))}
      </ul>
      <label htmlFor={`${taskId}-code`} className="sr-only">
        Решение на Java
      </label>
      <JavaCodeArea
        id={`${taskId}-code`}
        value={draft}
        placeholder="Вставь сюда Java-код"
        className="mt-4 min-h-48"
        onChange={(value) => writeDraft(taskId, value)}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          className="h-9"
          onClick={() => setCheckedText(draft)}
        >
          Проверить
        </Button>
        {draft.trim() ? (
          <Button
            type="button"
            variant="outline"
            className="h-9"
            onClick={() => {
              writeDraft(taskId, "");
              setCheckedText(null);
            }}
          >
            Очистить
          </Button>
        ) : null}
      </div>
      <div className="mt-4" aria-live="polite">
        {checks == null ? null : (
          <p className={cn("text-sm font-medium", passed ? "text-primary" : "text-foreground")}>
            {emptySubmit
              ? "Сначала вставь код."
              : passed
                ? "Решение сходится с задачей."
                : "Пока не сходится: смотри пункты над полем."}
            {stale && !emptySubmit ? " Текст уже другой, проверь ещё раз." : ""}
          </p>
        )}
      </div>
    </div>
  );
}
