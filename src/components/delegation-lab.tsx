"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  LOADER_LABEL,
  traceClass,
  type LoaderId,
  type TraceStep,
} from "@/content/classloader-trace";

const PRESETS = [
  { label: "String", value: "String" },
  { label: "ArrayList", value: "ArrayList" },
  { label: "java.sql", value: "java.sql.Connection" },
  { label: "User", value: "com.company.User" },
  { label: "Spring", value: "org.springframework.boot.SpringApplication" },
];

const OUTCOME_TEXT: Record<TraceStep["outcome"], string> = {
  delegate: "отдаёт родителю",
  miss: "не нашёл",
  hit: "нашёл",
};

export function DelegationLab() {
  const inputId = useId();
  const [value, setValue] = useState("");
  const result = traceClass(value);
  const error = result.ok ? "" : result.error;

  return (
    <div className="mt-5 rounded-xl border border-border bg-card/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-xl text-foreground">Кто его найдёт</h3>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">
          Учебная модель, не настоящая JVM
        </p>
      </div>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        Введите имя или возьмите пример из конспекта. Цепочка всегда стартует
        с Application и поднимается к Bootstrap.
      </p>

      <div className="mt-4 flex flex-col gap-3">
        <label htmlFor={inputId} className="text-sm font-medium">
          Имя класса
        </label>
        <Input
          id={inputId}
          value={value}
          spellCheck={false}
          autoComplete="off"
          placeholder="java.lang.String"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className="h-10 bg-background font-mono text-sm"
          onChange={(event) => setValue(event.target.value)}
        />
        {error ? (
          <p id={`${inputId}-error`} className="text-sm text-primary" role="alert">
            {error}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2" aria-label="Примеры из конспекта">
          {PRESETS.map((preset) => {
            const pressed = value === preset.value;
            return (
              <Button
                key={preset.value}
                type="button"
                size="sm"
                variant={pressed ? "default" : "outline"}
                aria-pressed={pressed}
                className="h-9"
                onClick={() => setValue(preset.value)}
              >
                {preset.label}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="mt-5" aria-live="polite">
        {!value.trim() ? (
          <p className="text-sm leading-6 text-muted-foreground">
            Пока пусто. String должен остановиться на Bootstrap, com.company.User
            — вернуться в Application.
          </p>
        ) : null}

        {result.ok ? <Trace trace={result.trace} /> : null}
      </div>
    </div>
  );
}

function Trace({
  trace,
}: {
  trace: Extract<ReturnType<typeof traceClass>, { ok: true }>["trace"];
}) {
  const owner = LOADER_LABEL[trace.owner];

  return (
    <div>
      <p className="text-sm leading-6">
        {trace.input === trace.fqn ? (
          <span className="font-mono">{trace.fqn}</span>
        ) : (
          <>
            <span className="font-mono">{trace.input}</span>
            {" — это "}
            <span className="font-mono">{trace.fqn}</span>
          </>
        )}
        {". Нашёл "}
        <span className="font-medium">{owner.name}</span>
        {": "}
        {trace.reason}.
        {trace.uncertain
          ? " Точный модуль здесь не разбирается, вне java.base стандартную библиотеку забирает Platform."
          : ""}
      </p>
      <ol className="mt-4 border-s border-border ps-1">
        {trace.steps.map((step, index) => (
          <StepRow key={`${step.loader}-${step.phase}-${index}`} step={step} index={index} />
        ))}
      </ol>
    </div>
  );
}

function StepRow({ step, index }: { step: TraceStep; index: number }) {
  const loader = LOADER_LABEL[step.loader];
  const hit = step.outcome === "hit";

  return (
    <li className="relative py-2 ps-5">
      <span
        className={cn(
          "absolute top-3.5 -left-[5px] size-2.5 rounded-full border",
          hit
            ? "border-primary bg-primary"
            : step.outcome === "miss"
              ? "border-muted-foreground/50 bg-background"
              : "border-foreground/30 bg-background",
        )}
        aria-hidden
      />
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-mono text-xs text-muted-foreground">
          {index + 1}
        </span>
        <span className={cn("text-sm", hit && "font-medium text-primary")}>
          {loader.name}
        </span>
        <span className="text-xs text-muted-foreground">
          {step.phase === "up" ? "вверх" : "обратно"}
        </span>
        <Outcome outcome={step.outcome} loader={step.loader} />
      </div>
    </li>
  );
}

function Outcome({
  outcome,
  loader,
}: {
  outcome: TraceStep["outcome"];
  loader: LoaderId;
}) {
  return (
    <span
      className={cn(
        "text-sm",
        outcome === "hit" ? "text-primary" : "text-muted-foreground",
      )}
    >
      {OUTCOME_TEXT[outcome]}
      {outcome === "hit" ? ` · ${LOADER_LABEL[loader].hint}` : ""}
    </span>
  );
}
