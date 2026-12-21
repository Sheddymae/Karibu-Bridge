import { guidanceDisclaimer } from "@/content/government-services";

/**
 * Site-wide config. Contact details, fees and company details are placeholders
 * until the founder confirms them. Bracketed values are listed in
 * docs/PLACEHOLDERS.md.
 */
export const site = {
  name: "Karibu Bridge",
  tagline: "Volunteer. Stay. Explore.",
  footerLine:
    "Welcome to Kenya. We'll guide you from first click to final goodbye.",
  description:
    "Karibu Bridge helps international volunteers find placements with registered Kenyan hosts, follow document checklists and plan their stay. Volunteer in Kenya. Travel with purpose.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "[email]",
  officeLocation:
    process.env.NEXT_PUBLIC_OFFICE_LOCATION?.trim() || "[office location]",
  legalName:
    process.env.NEXT_PUBLIC_LEGAL_NAME?.trim() ||
    "[registered company name]",
  companyNumber:
    process.env.NEXT_PUBLIC_COMPANY_NUMBER?.trim() || "[company number]",
  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "[WhatsApp number]",
  responseTime:
    process.env.NEXT_PUBLIC_RESPONSE_TIME?.trim() || "[X] working days",
  applicationFeeUsd:
    process.env.NEXT_PUBLIC_APPLICATION_FEE_USD?.trim() || "[X]",
  applicationFeeKes:
    process.env.NEXT_PUBLIC_APPLICATION_FEE_KES?.trim() || "[X]",
  lastReviewed: process.env.NEXT_PUBLIC_LAST_REVIEWED?.trim() || "[DATE]",
  flags: {
    /** Keep any claim about where donations go behind this flag until confirmed. */
    showDonationUse: process.env.NEXT_PUBLIC_SHOW_DONATION_USE === "true",
  },
};

/** A value is confirmed when it is set and is not a [BRACKET] placeholder. */
export function isConfirmed(value: string) {
  return value.length > 0 && !value.startsWith("[");
}

export const siteHasEmail = isConfirmed(site.email);

export const legalDisclaimer = guidanceDisclaimer;
