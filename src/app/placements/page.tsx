import type { Metadata } from "next";
import {
  PlacementsExplorer,
  type PlacementFilters,
} from "@/components/placements-explorer";
import { categories, isCategoryId } from "@/data/categories";
import { placements, regions, type Region } from "@/data/placements";
import { legalDisclaimer } from "@/data/site";

export const metadata: Metadata = {
  title: "Placements",
  description:
    "Browse volunteer placements in Kenya by category, region and duration. Current listings are sample data until hosts are verified.",
};

type SearchParams = Promise<{
  category?: string;
  region?: string;
  duration?: string;
}>;

const durationValues = new Set(["short", "mid", "long"]);

export default async function PlacementsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const initialFilters: PlacementFilters = {
    category: isCategoryId(params.category) ? params.category : "",
    region: regions.includes(params.region as Region)
      ? (params.region as Region)
      : "",
    duration:
      params.duration && durationValues.has(params.duration)
        ? params.duration
        : "",
  };

  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-3xl">
        <h1 className="h1">Find a placement in Kenya.</h1>
        <p className="lede mt-4">
          Filter by category, region and how long you can stay. Each listing
          shows the host type, the role and the requirements.
        </p>
      </div>

      <PlacementsExplorer
        placements={placements}
        categories={categories}
        regions={regions}
        initialFilters={initialFilters}
      />

      <div className="mt-8 max-w-3xl space-y-2">
        <p className="text-sm leading-relaxed text-ink-muted">
          Sample data: these listings, host names and registration numbers are
          placeholders. Sample hosts have not been verified yet. A placement
          shows a verified badge only when real verification data exists.
        </p>
        <p className="text-sm leading-relaxed text-ink-muted">
          {legalDisclaimer}
        </p>
      </div>
    </div>
  );
}
