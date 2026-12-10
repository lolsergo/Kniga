"use client";

import { useEffect, useRef } from "react";
import { editJavaCode } from "@/content/java-indent";
import { cn } from "@/lib/utils";

export function JavaCodeArea({
  id,
  value,
  disabled,
  placeholder,
  className,
  onChange,
}: {
  id: string;
  value: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  onChange: (value: string) => void;
}) {
  const area = useRef<HTMLTextAreaElement>(null);
  const caret = useRef<{ start: number; end: number } | null>(null);

  useEffect(() => {
    const node = area.current;
    const pending = caret.current;
    if (!node || !pending) {
      return;
    }
    node.selectionStart = pending.start;
    node.selectionEnd = pending.end;
    caret.current = null;
  }, [value]);

  return (
    <textarea
      ref={area}
      id={id}
      value={value}
      disabled={disabled}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      placeholder={placeholder}
      className={cn(
        "w-full resize-y rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm leading-6 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-70",
        className,
      )}
      style={{ tabSize: 4 }}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (disabled) {
          return;
        }
        const edit = editJavaCode(
          event.currentTarget.value,
          event.currentTarget.selectionStart,
          event.currentTarget.selectionEnd,
          event.key,
          event.shiftKey,
        );
        if (!edit) {
          return;
        }
        event.preventDefault();
        caret.current = { start: edit.selectionStart, end: edit.selectionEnd };
        onChange(edit.value);
      }}
    />
  );
}
