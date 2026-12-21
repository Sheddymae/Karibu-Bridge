import Link from "next/link";
import { Heart, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/logo";
import { isConfirmed, legalDisclaimer, site, siteHasEmail } from "@/data/site";

const explore = [
  { href: "/placements", label: "Volunteer placements" },
  { href: "/requirements", label: "Requirements hub" },
  { href: "/requirements/government-services", label: "Official government services" },
  { href: "/requirements/laws", label: "Laws in plain language" },
  { href: "/requirements/checklist", label: "Printable checklist" },
  { href: "/fees", label: "Fees and refunds" },
  { href: "/safety", label: "Safety and conduct" },
  { href: "/accommodation", label: "Places to stay" },
  { href: "/tours", label: "Tours and safaris" },
];

const company = [
  { href: "/about", label: "About Karibu Bridge" },
  { href: "/hosts", label: "For hosts" },
  { href: "/partners", label: "For stay and tour partners" },
  { href: "/apply", label: "Apply" },
  { href: "/privacy", label: "Privacy and data" },
  { href: "/login", label: "Log in" },
];

const footerLink =
  "rounded-sm text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function SiteFooter({ donateHref }: { donateHref: string }) {
  const hasWhatsApp = isConfirmed(site.whatsapp);
  const hasDonate = Boolean(process.env.NEXT_PUBLIC_DONATE_URL?.trim());
  const hasOffice = isConfirmed(site.officeLocation);
  const hasLegalName = isConfirmed(site.legalName);
  const hasCompanyNumber = isConfirmed(site.companyNumber);
  const whatsappHref = hasWhatsApp
    ? `https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`
    : undefined;

  return (
    <footer className="no-print mt-16 bg-primary-dark text-white lg:mt-24">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_0.9fr_1fr] lg:py-16">
        <div>
          <Logo variant="white" className="h-10 w-auto" eager />
          <p className="mt-4 text-base font-semibold">{site.tagline}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/90">
            {site.footerLine}
          </p>
          {hasDonate ? (
            <a href={donateHref} className="btn-primary mt-5">
              <Heart className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Donate
            </a>
          ) : null}
        </div>

        <div>
          <h2 className="font-heading text-base font-semibold text-white">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-base font-semibold text-white">
            Karibu Bridge
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-base font-semibold text-white">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {siteHasEmail ? (
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a href={`mailto:${site.email}`} className={footerLink}>
                  {site.email}
                </a>
              </li>
            ) : null}
            {hasWhatsApp && whatsappHref ? (
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLink}
                >
                  WhatsApp us
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            ) : null}
            {hasOffice ? (
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{site.officeLocation}</span>
              </li>
            ) : null}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-white/90">
            {legalDisclaimer}
          </p>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="container-page flex flex-col gap-1.5 py-6 text-[13px] leading-relaxed text-white/90 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Karibu Bridge.
            {hasLegalName ? ` ${site.legalName}.` : ""}
            {hasCompanyNumber ? ` Company number ${site.companyNumber}.` : ""}
          </p>
          <p>Guidance, not legal advice.</p>
        </div>
      </div>
    </footer>
  );
}
