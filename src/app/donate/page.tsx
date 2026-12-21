import type { Metadata } from "next";
import { ArrowRight, Heart } from "lucide-react";
import { site, siteHasEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "Donate",
  description: "Make a one-time donation to Karibu Bridge.",
};

export default function DonatePage() {
  const donateUrl = process.env.NEXT_PUBLIC_DONATE_URL?.trim();

  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-3xl">
        <h1 className="h1">Make a one-time donation.</h1>
        <p className="lede mt-4">
          Support Karibu Bridge with a single gift. One-time donations only.
        </p>
      </div>

      <div className="card mt-8 max-w-3xl p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-semibold text-ink">Donate</h2>
        {donateUrl ? (
          <>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              The donation page opens in a new tab. Your gift is a single
              payment.
            </p>
            <a
              href={donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5"
            >
              <Heart
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Donate
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </>
        ) : (
          <>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              Online giving is not connected yet.
            </p>
            <div className="mt-5 rounded-xl bg-primary-light p-4 text-base leading-relaxed text-ink">
              <p className="font-semibold text-primary-dark">
                Online giving is not live yet.
              </p>
              <p className="mt-1">
                To give today, email{" "}
                {siteHasEmail ? (
                  <a
                    href={`mailto:${site.email}?subject=Donation`}
                    className="font-semibold text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {site.email}
                  </a>
                ) : (
                  <span className="font-semibold">{site.email}</span>
                )}
                .
              </p>
            </div>
          </>
        )}

        {site.flags.showDonationUse ? (
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="font-heading text-[22px] font-semibold text-ink">
              Where your donation goes
            </h3>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              Details of how donations are used are confirmed by Karibu Bridge
              before they are published here.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
