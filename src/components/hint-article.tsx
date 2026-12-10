import type { ComponentType } from "react";
import { DelegationLab } from "@/components/delegation-lab";
import { IntegerCacheLab } from "@/components/integer-cache-lab";
import { PassByValueLab } from "@/components/pass-by-value-lab";
import { PhaseLab } from "@/components/phase-lab";
import { StringPoolLab } from "@/components/string-pool-lab";
import { StageQuiz } from "@/components/stage-quiz";
import { RichText } from "@/components/rich-text";
import { cn } from "@/lib/utils";
import type { Block, Hint, NoteTone } from "@/content/hints";

const LABS: Record<string, Record<string, ComponentType>> = {
  classloader: { delegation: DelegationLab, phases: PhaseLab },
  "integer-cache": { compare: IntegerCacheLab },
  "string-pool": { see: StringPoolLab },
  "pass-by-value": { cases: PassByValueLab },
};

const NOTE_STYLE: Record<NoteTone, string> = {
  csharp: "border-csharp bg-csharp-soft",
  extra: "border-primary/50 bg-primary/5",
  why: "border-foreground/25 bg-background",
};

function renderLab(hintId: string, sectionId: string) {
  const Lab = LABS[hintId]?.[sectionId];
  return Lab ? <Lab /> : null;
}

export function HintArticle({ hint }: { hint: Hint }) {
  return (
    <article>
      <p className="text-xs tracking-[0.16em] text-primary uppercase">
        {hint.block}
      </p>
      <h2 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">
        {hint.title}
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-foreground/90">
        <RichText text={hint.summary} />
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {hint.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-border px-2.5 py-1 text-xs tracking-wide text-muted-foreground uppercase"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-8 border-s-2 border-primary/70 ps-5 sm:ps-7">
        {hint.sections.map((section) => (
          <section key={section.id} className="mb-9">
            <h3 className="font-serif text-2xl">{section.heading}</h3>
            <div className="mt-3 space-y-3">
              {section.blocks.map((block, index) => (
                <BlockView key={`${section.id}-${index}`} block={block} />
              ))}
            </div>
            {renderLab(hint.id, section.id)}
          </section>
        ))}
        <StageQuiz key={hint.id} stageId={hint.id} />
      </div>
    </article>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.kind === "p") {
    return (
      <p className="max-w-2xl text-base leading-7">
        <RichText text={block.text} />
      </p>
    );
  }

  if (block.kind === "items") {
    return (
      <ul className="max-w-2xl space-y-3">
        {block.items.map((item) => {
          const title = item.title.trim();
          const text = item.text.trim();
          const redundant =
            text.toLocaleLowerCase("ru").startsWith(title.toLocaleLowerCase("ru")) ||
            title.toLocaleLowerCase("ru") === text.toLocaleLowerCase("ru");
          return (
            <li key={`${item.title}-${item.text}`}>
              {redundant ? (
                <p className="leading-7">
                  <RichText text={text} />
                </p>
              ) : (
                <>
                  <p className="font-medium">
                    <RichText text={title} />
                  </p>
                  <p className="mt-1 leading-7 text-foreground/90">
                    <RichText text={text} />
                  </p>
                </>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  if (block.kind === "phases") {
    return (
      <ol className="max-w-2xl space-y-4">
        {block.phases.map((phase, index) => (
          <li key={phase.title}>
            <p className="font-medium">
              <span className="mr-2 font-mono text-sm text-primary">
                {index + 1}
              </span>
              {phase.title}
            </p>
            <p className="mt-1 leading-7">
              <RichText text={phase.text} />
            </p>
            {phase.points ? (
              <ul className="mt-2 space-y-2 border-s border-border ps-4">
                {phase.points.map((point) => (
                  <li key={point.title} className="leading-7">
                    <span className="font-medium">{point.title}. </span>
                    <RichText text={point.text} />
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    );
  }

  if (block.kind === "code") {
    return (
      <figure className="max-w-2xl">
        <pre className="overflow-x-auto rounded-lg bg-foreground px-4 py-3 font-mono text-sm leading-6 text-background">
          <code>{block.code}</code>
        </pre>
        {block.caption ? (
          <figcaption className="mt-2 text-sm text-muted-foreground">
            {block.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (block.kind === "table") {
    return (
      <figure className="max-w-3xl overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-sm leading-6">
          <thead>
            <tr className="border-b border-border text-left">
              {block.headers.map((header) => (
                <th key={header} className="px-3 py-2 font-medium first:ps-0">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={`${row[0]}-${rowIndex}`} className="border-b border-border/70">
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${rowIndex}-${cellIndex}-${cell}`}
                    className="px-3 py-2 align-top first:ps-0"
                  >
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {block.caption ? (
          <figcaption className="mt-2 text-sm text-muted-foreground">{block.caption}</figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <aside
      className={cn(
        "max-w-2xl rounded-lg border-s-4 px-4 py-3",
        NOTE_STYLE[block.tone],
      )}
    >
      <p className="text-xs tracking-[0.14em] uppercase">
        {block.tone === "csharp" ? "C#" : block.title}
      </p>
      {block.tone === "csharp" ? (
        <p className="mt-1 font-medium">{block.title}</p>
      ) : null}
      <p className="mt-2 leading-7">
        <RichText text={block.text} />
      </p>
    </aside>
  );
}
