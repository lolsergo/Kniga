"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { compareAutoboxed } from "@/content/integer-cache";

const PRESETS = [
  { label: "100 и 100", left: "100", right: "100" },
  { label: "200 и 200", left: "200", right: "200" },
  { label: "−128", left: "-128", right: "-128" },
  { label: "128", left: "128", right: "128" },
];

export function IntegerCacheLab() {
  const leftId = useId();
  const rightId = useId();
  const [left, setLeft] = useState("100");
  const [right, setRight] = useState("100");
  const parsed = readPair(left, right);

  return (
    <div className="mt-5 rounded-xl border border-border bg-card/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-xl">== или equals</h3>
        <p className="text-xs tracking-wide text-muted-foreground uppercase">
          Модель Integer.valueOf
        </p>
      </div>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        Так ведёт себя автоупаковка. Конструктор{" "}
        <code className="rounded bg-foreground/8 px-1 py-0.5 font-mono text-[0.86em]">
          new Integer
        </code> кэш не использует,
        он устарел.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium" htmlFor={leftId}>
          a
          <Input
            id={leftId}
            value={left}
            inputMode="numeric"
            spellCheck={false}
            className="mt-1 h-10 bg-background font-mono"
            onChange={(event) => setLeft(event.target.value)}
          />
        </label>
        <label className="text-sm font-medium" htmlFor={rightId}>
          b
          <Input
            id={rightId}
            value={right}
            inputMode="numeric"
            spellCheck={false}
            className="mt-1 h-10 bg-background font-mono"
            onChange={(event) => setRight(event.target.value)}
          />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <Button
            key={preset.label}
            type="button"
            size="sm"
            variant="outline"
            className="h-9"
            onClick={() => {
              setLeft(preset.left);
              setRight(preset.right);
            }}
          >
            {preset.label}
          </Button>
        ))}
      </div>
      <div className="mt-4" aria-live="polite">
        {parsed.ok ? (
          <Verdict left={parsed.left} right={parsed.right} />
        ) : (
          <p className="text-sm text-primary" role="alert">
            {parsed.error}
          </p>
        )}
      </div>
    </div>
  );
}

function Verdict({ left, right }: { left: number; right: number }) {
  const verdict = compareAutoboxed(left, right);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Result
        title="a == b"
        value={verdict.sameReference ? "true" : "false"}
        text={
          verdict.sameReference
            ? "Один объект из кэша −128…127."
            : "Два разных объекта либо разные числа."
        }
      />
      <Result
        title="a.equals(b)"
        value={verdict.equalValue ? "true" : "false"}
        text={verdict.equalValue ? "Числа равны." : "Числа разные."}
      />
    </div>
  );
}

function Result({ title, value, text }: { title: string; value: string; text: string }) {
  return (
    <div className="rounded-lg border border-border bg-background p-3">
      <p className="font-mono text-sm">{title}</p>
      <p className="mt-2 font-serif text-3xl text-primary">{value}</p>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}

function readPair(left: string, right: string):
  | { ok: true; left: number; right: number }
  | { ok: false; error: string } {
  const a = readInteger(left);
  const b = readInteger(right);
  if (a === null || b === null) {
    return { ok: false, error: "Нужны два целых числа, например 100 и 200." };
  }
  return { ok: true, left: a, right: b };
}

function readInteger(raw: string) {
  const text = raw.trim();
  if (!/^-?\d+$/.test(text)) {
    return null;
  }
  const value = Number(text);
  if (!Number.isSafeInteger(value)) {
    return null;
  }
  return value;
}
