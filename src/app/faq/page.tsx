import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { faqItems } from "@/content/faq";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers to common questions about volunteering in Kenya with Karibu Bridge.",
};

export default function FaqPage() {
  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-3xl">
        <h1 className="h1">Frequently asked questions.</h1>
        <p className="lede mt-4">
          Short answers to common questions. These are guidance, not legal
          advice. Confirm current rules with the official agency before you
          travel.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {faqItems.map((item) => (
          <details key={item.id} className="card group min-w-0 p-5">
            <summary className="cursor-pointer list-none font-heading text-[18px] font-semibold leading-snug text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
              {item.question}
            </summary>
            <p className="mt-3 text-base leading-relaxed text-ink [overflow-wrap:anywhere]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/requirements" className="btn-primary">
          Check your documents
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <Link href="/" className="btn-link">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
