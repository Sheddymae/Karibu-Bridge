"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import type { RequirementCategory } from "@/content/requirements";
import { checklistTotal } from "@/content/requirements";

/**
 * Personal checklist card with a saved progress meter.
 * Ticks save to this browser. There are no accounts yet.
 */
export function ChecklistCard({
  category,
  headingLevel = 2,
}: {
  category: RequirementCategory;
  headingLevel?: 2 | 3;
}) {
  const storageKey = `karibu-requirements-${category.id}`;
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let saved: Record<string, boolean> = {};
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) saved = JSON.parse(raw) as Record<string, boolean>;
    } catch {
      saved = {};
    }
    // Sync React state with the ticks saved in this browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChecked(saved);
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(checked));
    } catch {
      // Storage can be full or blocked. The checklist still works without saving.
    }
  }, [checked, loaded, storageKey]);

  const allItems = category.sections.flatMap((section) => section.items);
  const total = checklistTotal(category);
  const done = allItems.filter((item) => checked[item.id]).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  const toggle = (id: string) =>
    setChecked((current) => ({ ...current, [id]: !current[id] }));

  return (
    <div className="card min-w-0 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <Heading className="h3 [overflow-wrap:anywhere]">
            {category.name} checklist
          </Heading>
          <p className="mt-1 text-base font-semibold text-primary-dark" aria-live="polite">
            {done} of {total} ready
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked({})}
          className="no-print inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-primary-light hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <RotateCcw
            className="h-4 w-4"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Reset
        </button>
      </div>

      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`${category.name} checklist progress`}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Ticks are saved in this browser only.
      </p>

      <div className="mt-6 space-y-6">
        {category.sections.map((section) => (
          <section key={section.id} aria-labelledby={`checklist-${category.id}-${section.id}`}>
            <h3
              id={`checklist-${category.id}-${section.id}`}
              className="font-heading text-[18px] font-semibold leading-snug text-ink"
            >
              {section.title}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {section.items.map((item) => {
                const isOn = Boolean(checked[item.id]);
                return (
                  <li
                    key={item.id}
                    className={`overflow-hidden rounded-xl border transition-colors duration-150 ${
                      isOn
                        ? "border-primary/50 bg-primary-light"
                        : "border-line bg-surface"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-pressed={isOn}
                      className="flex min-h-11 w-full items-start gap-3 p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                    >
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                          isOn
                            ? "border-primary bg-primary text-white"
                            : "border-ink-muted/50 bg-surface text-transparent"
                        }`}
                      >
                        <Check
                          className="h-3.5 w-3.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-base font-medium text-ink [overflow-wrap:anywhere]">
                          {item.label}
                        </span>
                        {item.note ? (
                          <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
                            {item.note}
                          </span>
                        ) : null}
                        {!item.required ? (
                          <span className="mt-1.5 inline-block rounded-full border border-line bg-background px-2.5 py-0.5 text-[13px] font-medium text-ink-muted">
                            If it applies to you
                          </span>
                        ) : null}
                      </span>
                    </button>
                    {item.serviceId ? (
                      <div className="border-t border-line/80 px-3.5 py-2">
                        <a
                          href={`/requirements/government-services#${item.serviceId}`}
                          className="btn-link min-h-9 text-[13px]"
                        >
                          See the official page
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="sr-only"> for {item.label}</span>
                        </a>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
