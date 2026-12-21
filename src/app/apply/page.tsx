import type { Metadata } from "next";
import { ApplyFlow } from "@/components/apply-flow";
import { placements } from "@/data/placements";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply for a volunteer placement in Kenya in four short steps. In this preview the application is saved in your browser.",
};

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ placement?: string }>;
}) {
  const params = await searchParams;
  const initialPlacement =
    placements.find((placement) => placement.slug === params.placement)?.slug ??
    "";

  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-4xl">
        <h1 className="h1">Apply for a volunteer placement.</h1>
        <p className="lede mt-4 max-w-2xl">
          Four short steps: choose your placement, tell the host about you, list
          your documents and review.
        </p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          One-time application fee: US${site.applicationFeeUsd} (KES{" "}
          {site.applicationFeeKes}), confirmed before you pay. In this preview,
          your application is saved on this device only and no payment is taken.
        </p>

        <ApplyFlow initialPlacement={initialPlacement} />
      </div>
    </div>
  );
}
