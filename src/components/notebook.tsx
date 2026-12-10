"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ExamView } from "@/components/exam-view";
import { HintArticle } from "@/components/hint-article";
import {
  clearAllSolved,
  markAllSolved,
  toggleSolved,
  useProgress,
} from "@/components/progress-store";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { hintText, notesLabel, type Hint } from "@/content/hints";

function groupHints(items: Hint[]) {
  const groups: { group: string; hints: Hint[] }[] = [];
  for (const hint of items) {
    const last = groups.at(-1);
    if (last && last.group === hint.group) {
      last.hints.push(hint);
    } else {
      groups.push({ group: hint.group, hints: [hint] });
    }
  }
  return groups;
}

export function Notebook({ hints }: { hints: Hint[] }) {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(hints[0]?.id ?? "");
  const progress = useProgress();
  const showingExam = activeId === "exam";
  const indexed = useMemo(
    () => hints.map((hint) => ({ hint, text: hintText(hint) })),
    [hints],
  );
  const filtered = indexed
    .filter(({ text }) => text.includes(query.trim().toLowerCase()))
    .map(({ hint }) => hint);
  const active = showingExam ? undefined : (filtered.find((hint) => hint.id === activeId) ?? filtered[0]);

  function openHint(id: string) {
    setActiveId(id);
    if (window.matchMedia("(max-width: 767px)").matches) {
      requestAnimationFrame(() => {
        document.getElementById("hint-article")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }

  return (
    <div className="mx-auto grid min-h-dvh w-full max-w-6xl gap-8 px-4 py-6 md:grid-cols-[17rem_minmax(0,1fr)] md:px-8 md:py-8">
      <header className="md:sticky md:top-0 md:max-h-dvh md:overflow-y-auto md:py-2">
        <p className="font-serif text-3xl tracking-tight">На полях</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Темы из конспекта «Java, части 1–2», структурированно. Рядом — короткие параллели с C#.
        </p>
        <p className="mt-3 text-xs tracking-[0.14em] text-primary uppercase">
          {notesLabel(hints.length)}
          {" · "}
          решено {progress.solved.length} из {hints.length}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:bg-card/80 hover:text-foreground"
            onClick={() => markAllSolved(hints.map((hint) => hint.id))}
          >
            Отметить все
          </button>
          <button
            type="button"
            className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:bg-card/80 hover:text-foreground"
            onClick={() => clearAllSolved()}
          >
            Снять все
          </button>
        </div>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Квадрат у главы ставит или снимает галочку вручную.
        </p>
        <button
          type="button"
          aria-current={showingExam ? "true" : undefined}
          className={cn(
            "mt-4 w-full rounded-lg border border-border px-3 py-2 text-left",
            showingExam ? "bg-card" : "hover:bg-card/80",
          )}
          onClick={() => openHint("exam")}
        >
          <span className="block font-serif text-lg leading-6">Экзамен</span>
          <span className="block text-xs leading-5 text-muted-foreground">
            Часть 1, часть 2 или общий. Ошибка снимает галочку этапа.
          </span>
        </button>

        <div className="relative mt-5">
          <label htmlFor="hint-search" className="sr-only">
            Найти тему
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            id="hint-search"
            value={query}
            placeholder="Класс, фаза, слово из C#"
            className="h-10 bg-card pl-8"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Среди текущих тем совпадений нет.
          </p>
        ) : (
          <nav className="mt-4 max-h-64 overflow-y-auto md:max-h-none md:overflow-visible" aria-label="Темы">
            {groupHints(filtered).map((section) => (
              <div key={section.group} className="mb-3">
                <p className="px-3 text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  {section.group}
                </p>
                <ul className="mt-1">
                  {section.hints.map((hint) => {
                    const selected = hint.id === active?.id;
                    const solved = progress.solved.includes(hint.id);
                    const again = !solved && progress.revoked[hint.id];
                    return (
                      <li key={hint.id}>
                        <div
                          className={cn(
                            "flex w-full items-start gap-1 rounded-lg px-1 py-1 transition-colors",
                            selected ? "bg-card" : "hover:bg-card/80",
                          )}
                        >
                          <button
                            type="button"
                            aria-pressed={solved}
                            aria-label={solved ? `Снять галочку: ${hint.title}` : `Поставить галочку: ${hint.title}`}
                            title={solved ? "Снять галочку" : "Поставить галочку"}
                            className={cn(
                              "mt-1.5 flex size-6 shrink-0 items-center justify-center rounded border text-sm",
                              solved
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border text-muted-foreground",
                            )}
                            onClick={() => toggleSolved(hint.id)}
                          >
                            {solved ? "✓" : again ? "!" : ""}
                          </button>
                          <button
                            type="button"
                            aria-current={selected ? "true" : undefined}
                            className="min-w-0 flex-1 rounded-lg px-2 py-2 text-left"
                            onClick={() => openHint(hint.id)}
                          >
                            <span className="font-serif text-lg leading-6">{hint.title}</span>
                            {again ? (
                              <span className="mt-1 block text-xs text-primary">нужно повторить</span>
                            ) : null}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        )}

        <p className="mt-6 hidden text-sm leading-6 text-muted-foreground md:block">
          Дальше кидай фрагмент конспекта. Сформулирую и допишу следующей пометкой.
        </p>
      </header>

      <main id="hint-article" className="min-w-0 scroll-mt-4 pb-16">
        {showingExam ? (
          <ExamView />
        ) : active ? (
          <HintArticle hint={active} />
        ) : (
          <div className="rounded-xl border border-dashed border-border px-5 py-10">
            <h2 className="font-serif text-3xl">Такой темы ещё нет</h2>
            <p className="mt-3 max-w-md leading-7 text-muted-foreground">
              Поиск ничего не нашёл. Сбрось строку или пришли кусок конспекта —
              разложу по разделам и допишу в книгу.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
