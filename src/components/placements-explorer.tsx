"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { PlacementCard } from "@/components/placement-card";
import { EmptyState } from "@/components/ui/empty-state";
import { categoryGuidance } from "@/content/categoryGuidance";
import { recommendedRequirementCategory } from "@/content/requirements";
import {
  categoryMap,
  isCategoryId,
  type Category,
} from "@/data/categories";
import type { Placement, Region } from "@/data/placements";

export type PlacementFilters = {
  category: string;
  region: string;
  duration: string;
};

const durations = [
  { value: "short", label: "Up to 2 weeks" },
  { value: "mid", label: "3-4 weeks" },
  { value: "long", label: "5+ weeks" },
];

function matchesDuration(placement: Placement, duration: string) {
  switch (duration) {
    case "short":
      return placement.durationMinWeeks <= 2;
    case "mid":
      return placement.durationMinWeeks <= 4 && placement.durationMaxWeeks >= 3;
    case "long":
      return placement.durationMaxWeeks >= 5;
    default:
      return true;
  }
}

function FilterFields({
  idPrefix,
  filters,
  categories,
  regions,
  onChange,
}: {
  idPrefix: string;
  filters: PlacementFilters;
  categories: Category[];
  regions: Region[];
  onChange: (key: keyof PlacementFilters, value: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      <div>
        <label htmlFor={`${idPrefix}-where`} className="label">
          Where
        </label>
        <select
          id={`${idPrefix}-where`}
          name="region"
          className="field"
          value={filters.region}
          onChange={(event) => onChange("region", event.target.value)}
        >
          <option value="">Anywhere in Kenya</option>
          {regions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${idPrefix}-what`} className="label">
          What
        </label>
        <select
          id={`${idPrefix}-what`}
          name="category"
          className="field"
          value={filters.category}
          onChange={(event) => onChange("category", event.target.value)}
        >
          <option value="">Any kind of volunteering</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${idPrefix}-when`} className="label">
          When
        </label>
        <select
          id={`${idPrefix}-when`}
          name="duration"
          className="field"
          value={filters.duration}
          onChange={(event) => onChange("duration", event.target.value)}
        >
          <option value="">Any length of stay</option>
          {durations.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">
          Filter by the length of stay you can offer.
        </p>
      </div>
    </div>
  );
}

export function PlacementsExplorer({
  placements,
  categories,
  regions,
  initialFilters,
}: {
  placements: Placement[];
  categories: Category[];
  regions: Region[];
  initialFilters: PlacementFilters;
}) {
  const [filters, setFilters] = useState<PlacementFilters>(initialFilters);
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const activeCount = [
    filters.category,
    filters.region,
    filters.duration,
  ].filter(Boolean).length;
  const hasFilters = activeCount > 0;

  const filtered = useMemo(
    () =>
      placements.filter(
        (placement) =>
          (!filters.category || placement.category === filters.category) &&
          (!filters.region || placement.region === filters.region) &&
          matchesDuration(placement, filters.duration),
      ),
    [placements, filters],
  );

  const updateFilters = (next: PlacementFilters) => {
    setFilters(next);
    const params = new URLSearchParams();
    if (next.category) params.set("category", next.category);
    if (next.region) params.set("region", next.region);
    if (next.duration) params.set("duration", next.duration);
    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      `/placements${query ? `?${query}` : ""}`,
    );
  };

  const onChange = (key: keyof PlacementFilters, value: string) => {
    updateFilters({ ...filters, [key]: value });
  };

  const clearFilters = () =>
    updateFilters({ category: "", region: "", duration: "" });

  // The same facts that open in the homepage reveal panel are shown here, so
  // nothing is hover-only. See categoryGuidance.ts.
  const guidanceCategory = isCategoryId(filters.category)
    ? filters.category
    : null;

  useEffect(() => {
    if (!sheetOpen) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheetOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [sheetOpen]);

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="hidden lg:block" aria-label="Filter placements">
        <div className="card sticky top-24 p-6">
          <h2 className="font-heading text-[20px] font-semibold leading-snug text-ink">
            Filter placements
          </h2>
          <div className="mt-4">
            <FilterFields
              idPrefix="desktop"
              filters={filters}
              categories={categories}
              regions={regions}
              onChange={onChange}
            />
          </div>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="btn-link mt-4 text-sm"
            >
              <RotateCcw
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Clear filters
            </button>
          ) : null}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-base text-ink-muted" aria-live="polite">
            Showing{" "}
            <span className="font-semibold text-ink">{filtered.length}</span> of{" "}
            {placements.length} placements
          </p>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-expanded={sheetOpen}
            aria-controls="placement-filters-sheet"
            className="btn-secondary lg:hidden"
          >
            <SlidersHorizontal
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Filters{activeCount > 0 ? ` (${activeCount})` : ""}
          </button>
        </div>

        {guidanceCategory ? (
          <section
            id="category-guidance"
            aria-labelledby="category-guidance-title"
            className="mt-5 scroll-mt-28 rounded-card border border-line bg-surface p-5 sm:p-6"
          >
            <h2
              id="category-guidance-title"
              className="font-heading text-[20px] font-semibold leading-snug text-ink"
            >
              {categoryMap[guidanceCategory].name}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink">
              {categoryMap[guidanceCategory].blurb}
            </p>
            <ul className="mt-3 space-y-1.5 text-base leading-relaxed text-ink">
              {categoryGuidance[guidanceCategory].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Need the documents for this pathway?{" "}
              <Link
                href={`/requirements/${recommendedRequirementCategory(guidanceCategory)}`}
                className="font-semibold text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Open the requirements
              </Link>
            </p>
          </section>
        ) : null}

        {filtered.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((placement) => (
              <PlacementCard
                key={placement.slug}
                placement={placement}
                headingLevel={2}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="No placements match these filters yet."
              body="New placements are added as hosts are checked. Try fewer filters, or open the document checklist while you plan."
            >
              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary"
              >
                Clear filters
              </button>
              <Link href="/requirements/checklist" className="btn-link">
                Open the checklist
              </Link>
            </EmptyState>
          </div>
        )}
      </div>

      {sheetOpen ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close filters"
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40"
            onClick={() => setSheetOpen(false)}
          />
          <div
            id="placement-filters-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="placement-filters-title"
            className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-2xl border-t border-line bg-background p-5 pb-8"
          >
            <div className="flex items-center justify-between gap-3">
              <h2
                id="placement-filters-title"
                className="font-heading text-[22px] font-semibold leading-snug text-ink"
              >
                Filter placements
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close filters"
                onClick={() => setSheetOpen(false)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors duration-150 hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4">
              <FilterFields
                idPrefix="sheet"
                filters={filters}
                categories={categories}
                regions={regions}
                onChange={onChange}
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="btn-primary flex-1"
              >
                Show {filtered.length}{" "}
                {filtered.length === 1 ? "placement" : "placements"}
              </button>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-secondary"
                >
                  <RotateCcw
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  Clear
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
