"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const CASES = [
  {
    id: "int",
    title: "Примитив",
    caller: "age = 20",
    action: "метод пишет age = 30",
    after: "age = 20",
    text: "В метод ушла копия числа. Присваивание меняет только её.",
  },
  {
    id: "field",
    title: "Поле объекта",
    caller: "cat.name = «Мурка»",
    action: "метод пишет cat.name = «Барсик»",
    after: "cat.name = «Барсик»",
    text: "Скопирована ссылка, но она ведёт на тот же объект. Поле видно снаружи.",
  },
  {
    id: "rebind",
    title: "Новый объект",
    caller: "cat.name = «Мурка»",
    action: "метод пишет cat = new Cat(«Рыжик»)",
    after: "cat.name = «Мурка»",
    text: "Новая ссылка записывается в копию параметра. У вызывающего кода остаётся прежний объект.",
  },
] as const;

export function PassByValueLab() {
  const [caseId, setCaseId] = useState<(typeof CASES)[number]["id"]>("int");
  const [called, setCalled] = useState(false);
  const current = CASES.find((item) => item.id === caseId) ?? CASES[0];

  return (
    <div className="mt-5 rounded-xl border border-border bg-card/80 p-4 sm:p-5">
      <h3 className="font-serif text-xl">Что увидит вызывающий код</h3>
      <div
        className="mt-4 flex flex-wrap gap-2"
        role="radiogroup"
        aria-label="Что передали в метод"
      >
        {CASES.map((item) => (
          <Button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={item.id === caseId}
            size="sm"
            variant={item.id === caseId ? "default" : "outline"}
            className="h-9"
            onClick={() => {
              setCaseId(item.id);
              setCalled(false);
            }}
          >
            {item.title}
          </Button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-lg border border-border bg-background p-3">
          <p className="text-xs tracking-wide text-muted-foreground uppercase">До вызова</p>
          <p className="mt-2 font-mono text-sm">{current.caller}</p>
        </div>
        <div className="rounded-lg border border-border bg-background p-3">
          <p className="text-xs tracking-wide text-muted-foreground uppercase">После вызова</p>
          <p className="mt-2 font-mono text-sm">{called ? current.after : "ещё не вызывали"}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6">{called ? current.text : current.action}</p>
      <Button type="button" className="mt-3 h-9" onClick={() => setCalled(true)}>
        Вызвать метод
      </Button>
    </div>
  );
}
