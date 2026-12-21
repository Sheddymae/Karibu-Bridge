import { ArrowRight, ShieldCheck } from "lucide-react";

const rules = [
  "No unsupervised access to children. Stay with staff or another adult at all times.",
  "Police clearance, a home-country criminal record certificate, proof of legal status and insurance are required before acceptance.",
  "Very short child-facing placements are not listed. Respect the host's minimum stay and age rule.",
  "Report any concern to your host's safeguarding lead the same day. A police check is not a guarantee of safety.",
];

/**
 * Child protection card. Appears at the top of every children's placement
 * page and on the requirements hub.
 */
export function SafeguardingCard({
  policyHref = "/safety#safeguarding",
  headingLevel = 3,
  title = "Child protection",
  className = "",
}: {
  policyHref?: string;
  headingLevel?: 2 | 3;
  title?: string;
  className?: string;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <section
      className={`callout-teal min-w-0 ${className}`}
      aria-labelledby="safeguarding-card-title"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <Heading
            id="safeguarding-card-title"
            className="font-heading text-[20px] font-semibold leading-snug text-ink sm:text-[22px]"
          >
            {title}
          </Heading>
          <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink [overflow-wrap:anywhere]">
            {rules.map((rule) => (
              <li key={rule} className="flex items-start gap-2.5">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <a href={policyHref} className="btn-link mt-3 text-sm">
            Read the full safeguarding policy
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
