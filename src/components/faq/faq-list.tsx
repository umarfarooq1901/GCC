"use client";

import { Plus } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { FaqItem, FaqSection } from "@/content/faq";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/** Question numbers run 1–22 across all sections, so offset each section by the ones before it. */
function withNumbers(sections: FaqSection[]) {
  let n = 0;
  return sections.map((s) => ({ ...s, items: s.items.map((item) => ({ ...item, n: ++n })) }));
}

/**
 * FAQs: a sticky section index (desktop) beside grouped, numbered questions.
 * Any number of answers can be open at once; the first starts open. Closed
 * answers stay in the DOM (collapsed and inert) so they remain searchable.
 */
export function FaqList({ sections }: { sections: FaqSection[] }) {
  const numbered = withNumbers(sections);
  const [open, setOpen] = useState<Set<number>>(() => new Set([1]));
  const [active, setActive] = useState(sections[0]?.id);

  const toggle = (n: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });

  // Highlight the section currently in view in the index.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-160px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-14">
      <aside className="hidden lg:block">
        <nav aria-label="FAQ sections" className="sticky top-40 rounded-[1.5rem] border border-line bg-white p-3 shadow-[0_24px_60px_-40px_rgba(10,33,76,0.45)]">
          <p className="px-3 pt-2 pb-3 font-display text-xs font-bold tracking-[0.18em] text-saffron-600 uppercase">Sections</p>
          <ul className="space-y-1">
            {numbered.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[0.93rem] font-medium transition-colors",
                    active === s.id ? "bg-navy text-white" : "text-ink hover:bg-mist hover:text-navy",
                  )}
                >
                  {s.title}
                  <span
                    className={cn(
                      "grid h-6 min-w-6 shrink-0 place-items-center rounded-full px-1.5 font-display text-xs font-bold",
                      active === s.id ? "bg-saffron text-white" : "bg-mist text-navy",
                    )}
                  >
                    {s.items.length}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="space-y-14">
        {numbered.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-40">
            <span aria-hidden className="bg-tricolor block h-1 w-10 rounded-full" />
            <h2 id={`${s.id}-title`} className="mt-3 text-2xl leading-tight font-bold sm:text-[1.7rem]">
              {s.title}
            </h2>
            <div className="mt-6 space-y-3">
              {s.items.map((item) => (
                <Question key={item.n} item={item} n={item.n} open={open.has(item.n)} onToggle={() => toggle(item.n)} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function Question({ item, n, open, onToggle }: { item: FaqItem; n: number; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300",
        open ? "border-navy/20 shadow-[0_24px_50px_-34px_rgba(10,33,76,0.7)]" : "border-line hover:border-navy/25",
      )}
    >
      <span aria-hidden className={cn("bg-tricolor absolute inset-y-0 left-0 w-1 origin-top transition-transform duration-300", open ? "scale-y-100" : "scale-y-0")} />
      <h3>
        <button
          id={`${id}-q`}
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex w-full items-start gap-4 px-5 py-5 text-left sm:gap-5 sm:px-7"
        >
          <span className={cn("mt-0.5 font-display text-sm font-extrabold tabular-nums transition-colors", open ? "text-saffron-600" : "text-muted")}>{pad(n)}</span>
          <span className="flex-1 font-display text-[1.02rem] leading-snug font-semibold text-ink sm:text-lg">{item.q}</span>
          <span
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300",
              open ? "bg-cta rotate-45 text-white" : "bg-mist text-navy",
            )}
          >
            <Plus className="size-4" strokeWidth={2.5} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 px-5 pb-6 text-[0.98rem] leading-relaxed text-body sm:pr-16 sm:pl-[4.25rem]">
            {item.a.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {item.list && (
              <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                {item.list.map((li) => (
                  <li key={li} className="flex items-start gap-2.5 rounded-xl bg-mist px-3.5 py-2.5 text-[0.95rem] text-ink">
                    <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-saffron" />
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
