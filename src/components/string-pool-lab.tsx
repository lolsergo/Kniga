"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { samePooledString, type StringSource } from "@/content/string-pool";

const SOURCES: { id: StringSource; label: string; code: string }[] = [
  { id: "literal", label: "литерал", code: '"Java"' },
  { id: "new", label: "new", code: 'new String("Java")' },
  { id: "intern", label: "intern", code: 'new String("Java").intern()' },
];

export function StringPoolLab() {
  const [left, setLeft] = useState<StringSource>("literal");
  const [right, setRight] = useState<StringSource>("new");
  const same = samePooledString(left, right);

  return (
    <div className="mt-5 rounded-xl border border-border bg-card/80 p-4 sm:p-5">
      <h3 className="font-serif text-xl">Один текст, какие ссылки</h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        Обе стороны содержат Java. equals будет true в любом сочетании.
        == смотрит, попали ли строки в пул.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <SourcePicker legend="a" value={left} onChange={setLeft} />
        <SourcePicker legend="b" value={right} onChange={setRight} />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-lg border border-border bg-background p-3">
          <p className="font-mono text-sm">a == b</p>
          <p className="mt-2 font-serif text-3xl text-primary">{same ? "true" : "false"}</p>
        </div>
        <div className="rounded-lg border border-border bg-background p-3">
          <p className="font-mono text-sm">a.equals(b)</p>
          <p className="mt-2 font-serif text-3xl text-primary">true</p>
        </div>
      </div>
    </div>
  );
}

function SourcePicker({
  legend,
  value,
  onChange,
}: {
  legend: string;
  value: StringSource;
  onChange: (value: StringSource) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-2 flex flex-col gap-2">
        {SOURCES.map((source) => (
          <Button
            key={source.id}
            type="button"
            size="sm"
            variant={value === source.id ? "default" : "outline"}
            aria-pressed={value === source.id}
            className="h-auto justify-start gap-2 py-2 whitespace-normal font-mono"
            onClick={() => onChange(source.id)}
          >
            <span className="font-sans">{source.label}</span>
            <span className="text-xs opacity-80">{source.code}</span>
          </Button>
        ))}
      </div>
    </fieldset>
  );
}
