"use client";

import { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";

/** Shows the tours saved in this browser for the "Add to my trip" action. */
export function TripTray({
  tours,
}: {
  tours: Array<{ slug: string; title: string }>;
}) {
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const read = () => {
      try {
        setSelected(
          tours
            .filter(
              (tour) =>
                window.localStorage.getItem(`karibu-trip-${tour.slug}`) === "1",
            )
            .map((tour) => tour.slug),
        );
      } catch {
        setSelected([]);
      }
    };
    read();
    window.addEventListener("karibu-trip-change", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("karibu-trip-change", read);
      window.removeEventListener("storage", read);
    };
  }, [tours]);

  const clear = () => {
    try {
      tours.forEach((tour) =>
        window.localStorage.removeItem(`karibu-trip-${tour.slug}`),
      );
    } catch {
      // Ignore blocked storage.
    }
    setSelected([]);
    window.dispatchEvent(new Event("karibu-trip-change"));
  };

  const selectedTitles = tours
    .filter((tour) => selected.includes(tour.slug))
    .map((tour) => tour.title);

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Check
            className="mt-1 h-5 w-5 shrink-0 text-primary-dark"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div>
            <p className="text-base font-semibold text-ink">
              My trip: {selected.length} of {tours.length} breaks saved
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-ink-muted" aria-live="polite">
              {selectedTitles.length > 0
                ? selectedTitles.join(", ")
                : "No breaks added yet. Your saved breaks stay in this browser only."}
            </p>
          </div>
        </div>
        {selected.length > 0 ? (
          <button type="button" onClick={clear} className="btn-link text-sm">
            <RotateCcw
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Clear trip
          </button>
        ) : null}
      </div>
    </div>
  );
}
