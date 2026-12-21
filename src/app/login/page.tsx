import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ListChecks } from "lucide-react";

export const metadata: Metadata = {
  title: "Log in",
  description:
    "Karibu Bridge accounts are not live yet. Your checklist and saved applications stay in this browser.",
};

export default function LoginPage() {
  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-3xl">
        <h1 className="h1">Log in.</h1>
        <p className="lede mt-4">
          Accounts are not live yet. There is no password to enter today.
        </p>

        <div className="card mt-8 p-6 sm:p-8">
          <h2 className="h2">Your work is saved in this browser</h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Checklist ticks, saved applications and your trip list stay on this
            device. They are not sent to a server, so there is nothing to log in
            to yet. When accounts launch, this page will let you save progress
            across devices.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/requirements/checklist" className="btn-primary">
              <ListChecks
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Open your checklist
            </Link>
            <Link href="/apply" className="btn-secondary">
              Start an application
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
            <Link href="/placements" className="btn-link">
              Find a placement
            </Link>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">
            Read how we handle personal data on our{" "}
            <Link
              href="/privacy"
              className="font-semibold text-primary-dark underline underline-offset-4"
            >
              privacy page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
