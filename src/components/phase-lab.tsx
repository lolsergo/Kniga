"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const STAGES = [
  {
    id: "absent",
    title: "Ещё нет",
    value: "—",
    console: "—",
    text: "Класса в JVM нет. Поля number тоже нет.",
  },
  {
    id: "loading",
    title: "Loading",
    value: "—",
    console: "—",
    text: "Байты .class уже в памяти. Память под number ещё не выделена.",
  },
  {
    id: "preparation",
    title: "Preparation",
    value: "0",
    console: "—",
    text: "Память есть, в number лежит значение по умолчанию для int. Запись = 10 ещё не выполнялась, static-блок тоже молчит.",
  },
  {
    id: "init",
    title: "Initialization",
    value: "10",
    console: "Class initialized",
    text: "Выполнились инициализатор поля и static-блок. Только теперь чужой код может прочитать number как 10.",
  },
] as const;

type StageId = (typeof STAGES)[number]["id"];

export function PhaseLab() {
  const [stageId, setStageId] = useState<StageId>("preparation");
  const stage = STAGES.find((item) => item.id === stageId) ?? STAGES[2];

  function move(key: string) {
    const index = STAGES.findIndex((item) => item.id === stageId);
    if (key === "ArrowRight") {
      setStageId(STAGES[Math.min(index + 1, STAGES.length - 1)].id);
    }
    if (key === "ArrowLeft") {
      setStageId(STAGES[Math.max(index - 1, 0)].id);
    }
  }

  return (
    <div className="mt-5 rounded-xl border border-border bg-card/80 p-4 sm:p-5">
      <h3 className="font-serif text-xl">Сначала 0, потом 10</h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        Так поле выглядит внутри JVM. Обычная программа это ноль не застаёт:
        она читает number уже после инициализации.
      </p>

      <div
        className="mt-4 flex flex-wrap gap-2"
        role="radiogroup"
        aria-label="Фаза класса"
        onKeyDown={(event) => move(event.key)}
      >
        {STAGES.map((item) => {
          const selected = item.id === stageId;
          return (
            <Button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              size="sm"
              variant={selected ? "default" : "outline"}
              className="h-9"
              onClick={() => setStageId(item.id)}
            >
              {item.title}
            </Button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-lg border border-border bg-background p-3">
          <p className="text-xs tracking-wide text-muted-foreground uppercase">
            Поле
          </p>
          <p className="mt-2 font-mono text-sm">static int number = 10;</p>
          <p className="mt-3 font-serif text-4xl text-primary">{stage.value}</p>
        </div>
        <div className="rounded-lg bg-foreground p-3 text-background">
          <p className="text-xs tracking-wide text-background/60 uppercase">
            Консоль
          </p>
          <p className="mt-3 font-mono text-sm">{stage.console}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6">{stage.text}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Verification и resolution значение number не меняют. Проверка байткода
        идёт до нуля, разрешение ссылок — про другие классы, не про это поле.
      </p>
    </div>
  );
}
