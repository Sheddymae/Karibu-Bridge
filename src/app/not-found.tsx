import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page py-20 text-center">
      <div className="mx-auto max-w-2xl">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-card bg-primary-light text-primary-dark">
          <Compass className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <p className="mt-6 font-heading text-5xl font-bold text-primary-dark">
          404
        </p>
        <h1 className="h2 mt-2">This page does not lead to a placement.</h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink-muted">
          The page may have moved, or the link may be wrong. Go back to the
          placements list or return to the home page.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Link href="/placements" className="btn-primary">
            Browse placements
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
          <Link href="/" className="btn-link">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
