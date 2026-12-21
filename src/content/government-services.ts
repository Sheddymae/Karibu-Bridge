import type { CategoryId } from "@/data/categories";

/**
 * Official government sources for Karibu Bridge.
 *
 * Every external government link on the site lives in this file. Government
 * links must use a .go.ke domain, except Kenya Law legislation on
 * new.kenyalaw.org. tests/links.test.ts enforces that rule.
 *
 * Never add a fee, processing time, validity period or eligibility claim here.
 * Fees and processing times are set by the agency and change. Link out instead.
 */

export type GovStage =
  | "before-you-apply"
  | "documents"
  | "immigration"
  | "health"
  | "arrival";

export type GovAppliesTo =
  | "all"
  | "student"
  | "medical"
  | "teaching"
  | "community"
  | "church"
  | "children";

export type GovService = {
  id: string;
  title: string;
  agency: string;
  /** Must be .go.ke, or new.kenyalaw.org for legislation. */
  officialUrl: string;
  stage: GovStage;
  appliesTo: GovAppliesTo[];
  whoNeedsIt: string;
  whatItIsFor: string;
  beforeYouApply: string[];
  goodToKnow: string;
  /** ISO date, set when a person confirms the link. */
  lastChecked: string;
  checkedBy: string;
  /** Show nothing public until this is cleared by a human reviewer. */
  needsVerification?: boolean;
  /** Show the reusable ScamWarning inside the card. */
  showScamWarning?: boolean;
};

export type GovReminder = {
  id: string;
  stage: GovStage;
  title: string;
  body: string;
};

export type LawLink = {
  label: string;
  url: string;
};

export type LawSource = {
  id: string;
  title: string;
  citation: string;
  /** One line for the accordion summary. */
  whatItMeans: string;
  details: string;
  links: LawLink[];
  lastChecked: string;
  checkedBy: string;
  needsVerification?: boolean;
};

/** Page-level review date for the requirements section and government cards. */
export const govReview = {
  lastReviewed: "2026-12-20",
  checkedBy: "Karibu Bridge source review",
} as const;

export const guidanceDisclaimer =
  "This is a guide, not legal advice. Rules change. Confirm current requirements with the official agency before you travel.";

export const passGuidance =
  "Which immigration pass or permission applies depends on your nationality, your activity and the length of your stay. Immigration decides. We recommend you ask the Department of Immigration Services in writing before travelling, and we will help you gather the host documents they ask for.";

export const scamWarningText =
  "The only official Kenya eTA website is etakenya.go.ke. Other sites may charge extra fees. Karibu Bridge never charges for government forms and never asks for your passport details outside your secure application.";

export const govStages: Array<{
  id: GovStage;
  label: string;
  description: string;
}> = [
  {
    id: "before-you-apply",
    label: "Before you apply",
    description:
      "Understand the rules. Ask Immigration which permission fits your activity before you commit to dates or flights.",
  },
  {
    id: "documents",
    label: "Getting your documents",
    description:
      "Collect police checks, host letters and professional approvals. Keep digital and printed copies.",
  },
  {
    id: "immigration",
    label: "Immigration",
    description:
      "Read the pass guidance and use only official government pages for forms and applications.",
  },
  {
    id: "health",
    label: "Health and insurance",
    description:
      "Arrange travel and medical insurance for your full stay. Check health requirements before you fly.",
  },
  {
    id: "arrival",
    label: "Arrival and conduct",
    description:
      "Carry your documents, check in with your host and follow the safeguarding rules during your stay.",
  },
];

export const governmentServices: GovService[] = [
  {
    id: "eta",
    title: "Electronic Travel Authorisation (eTA)",
    agency: "Directorate of Immigration Services",
    officialUrl: "https://etakenya.go.ke/",
    stage: "immigration",
    appliesTo: ["all"],
    whoNeedsIt:
      "Most visitors who are not exempt need an approved eTA before they travel to Kenya.",
    whatItIsFor:
      "It is an entry authorisation for visitors. It does not by itself give permission to work or volunteer.",
    beforeYouApply: [
      "Check on the official portal whether you need an eTA.",
      "Have your passport, travel dates and host or accommodation details ready.",
      "Apply early enough for approval to arrive before you fly.",
    ],
    goodToKnow:
      "Fees and processing times are set by the agency and change. Check the official page. Do not buy non-refundable travel before approval.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
    showScamWarning: true,
  },
  {
    id: "immigration-main",
    title: "Immigration main site",
    agency: "Directorate of Immigration Services",
    officialUrl: "https://immigration.go.ke/",
    stage: "immigration",
    appliesTo: ["all"],
    whoNeedsIt:
      "Anyone who needs to check Kenyan entry rules, passes, permits or official notices.",
    whatItIsFor:
      "The official source for current immigration notices, pass types and contact details.",
    beforeYouApply: [
      "Use the official site to check current rules, not older guides.",
      "Read official notices before you pay for travel.",
    ],
    goodToKnow:
      "Rules change. Confirm your situation with the Department of Immigration Services in writing before you travel.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "efns",
    title: "Foreign National Services portal (eFNS)",
    agency: "Directorate of Immigration Services",
    officialUrl: "https://fns.immigration.go.ke/",
    stage: "documents",
    appliesTo: ["all"],
    whoNeedsIt:
      "People applying for a Kenyan pass or permit through the online system.",
    whatItIsFor:
      "The official online portal for pass and permit applications.",
    beforeYouApply: [
      "Create an account on the official portal only.",
      "Check which pass or permit applies to you before you apply.",
    ],
    goodToKnow:
      "Fees and processing times are set by the agency and change. Check the official page.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "passes-info-pack",
    title: "Passes information pack",
    agency: "Directorate of Immigration Services",
    officialUrl: "https://fns.immigration.go.ke/infopack/passes/",
    stage: "documents",
    appliesTo: ["all"],
    whoNeedsIt:
      "Anyone who needs to understand the pass types before they apply.",
    whatItIsFor:
      "It lists the pass types, what each is for and the forms used.",
    beforeYouApply: [
      "Read the pass categories with your host.",
      "Ask Immigration in writing which pass fits your activity.",
      "Do not assume a visitor entry covers volunteer work.",
    ],
    goodToKnow:
      "Do not rely on a pass name from a blog or agency. Confirm your situation with Immigration directly.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "internship-pass",
    title: "Student / Research / Internship Pass",
    agency: "Directorate of Immigration Services",
    officialUrl: "https://immigration.go.ke/internship-research-pass/",
    stage: "immigration",
    appliesTo: ["student", "medical"],
    whoNeedsIt:
      "Students and researchers placed in an academic, research or internship programme accepted by a Kenyan institution.",
    whatItIsFor:
      "It may apply to some student and internship placements. Immigration decides if it fits your situation.",
    beforeYouApply: [
      "Ask your host for a placement letter stamped by the institution.",
      "Confirm with Immigration in writing whether this pass may apply to you.",
      "Have your passport and institution letter ready.",
    ],
    goodToKnow:
      "This pass may apply to some student and internship placements. It is not a promise of approval.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "police-clearance",
    title: "Kenyan police clearance (Certificate of Good Conduct)",
    agency: "Directorate of Criminal Investigations, via eCitizen",
    officialUrl: "https://accounts.ecitizen.go.ke/",
    stage: "documents",
    appliesTo: ["all"],
    whoNeedsIt:
      "People who need a Kenyan police clearance certificate, for example when a host or Immigration asks for one.",
    whatItIsFor:
      "It is the Kenyan certificate of good conduct. Your home-country police certificate comes from your own country.",
    beforeYouApply: [
      "Create an eCitizen account on the official site.",
      "Book an appointment to give fingerprints in person.",
      "Check with your host whether a Kenyan certificate is required.",
    ],
    goodToKnow:
      "Fees and processing times are set by the agency and change. Check the official page.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "kmpdc",
    title: "Doctors and dentists: foreign licensing",
    agency: "Kenya Medical Practitioners and Dentists Council",
    officialUrl: "https://kmpdc.go.ke/foreign-trained-doctors/",
    stage: "documents",
    appliesTo: ["medical"],
    whoNeedsIt:
      "Foreign medical and dental students on an elective, and foreign practitioners, who plan clinical work.",
    whatItIsFor:
      "The Council licenses or registers foreign medical and dental practitioners before they do clinical work.",
    beforeYouApply: [
      "Check the Council's requirements for your profession and status.",
      "Ask your host for a supervision plan and invitation letter.",
      "Do not do clinical work before you receive approval or registration.",
    ],
    goodToKnow:
      "Non-clinical roles do not need clinical licensing, but non-clinical volunteers cannot perform medical procedures.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "children-act-2022",
    title: "Children Act 2022 (Cap. 141)",
    agency: "Kenya Law",
    officialUrl:
      "https://new.kenyalaw.org/akn/ke/act/2022/29/eng@2022-12-31",
    stage: "before-you-apply",
    appliesTo: ["children", "teaching", "church", "community"],
    whoNeedsIt:
      "Anyone working with children, and hosts that run children's services.",
    whatItIsFor:
      "It sets out Kenya's law on child protection and charitable children's institutions.",
    beforeYouApply: [
      "Read the plain-language summary on our laws page.",
      "Ask your host how it applies child protection rules.",
      "Check with the National Council for Children's Services before working in a children's institution.",
    ],
    goodToKnow:
      "Existing charitable children's institutions must move to family-based care by 2032. Confirm the current position with the Council.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "nccs",
    title: "Child protection and children's institutions",
    agency: "National Council for Children's Services",
    officialUrl: "https://www.nccs.go.ke",
    stage: "before-you-apply",
    appliesTo: ["children", "teaching", "church"],
    whoNeedsIt:
      "People and hosts involved in children's services or charitable children's institutions.",
    whatItIsFor:
      "The Council regulates and oversees children's services in Kenya.",
    beforeYouApply: [
      "Check the Council's current guidance for children's institutions.",
      "Ask your host for its registration details and child-protection policy.",
    ],
    goodToKnow:
      "Rules for children's institutions are changing. Confirm the current rules with the Council before you apply.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "odpc",
    title: "Data protection",
    agency: "Office of the Data Protection Commissioner",
    officialUrl: "https://www.odpc.go.ke/",
    stage: "before-you-apply",
    appliesTo: ["all"],
    whoNeedsIt:
      "Karibu Bridge and any organisation that handles personal data, including passports and certificates.",
    whatItIsFor:
      "The Office registers data controllers and processors and explains people's data rights.",
    beforeYouApply: [
      "Read how Karibu Bridge handles your documents on our privacy page.",
      "Ask us before sending passport or certificate details by email.",
    ],
    goodToKnow:
      "Karibu Bridge must protect passport and certificate data and register with the Data Commissioner. Volunteers have rights over their data.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "mfa",
    title: "Consular and travel help for visitors",
    agency: "Ministry of Foreign and Diaspora Affairs",
    officialUrl: "https://mfa.go.ke",
    stage: "arrival",
    appliesTo: ["all"],
    whoNeedsIt:
      "Visitors who need general government or consular contact information.",
    whatItIsFor:
      "The Ministry provides consular and travel information and contacts for visitors.",
    beforeYouApply: [
      "Save your embassy or high commission contact before you travel.",
      "Keep copies of your passport and insurance details.",
    ],
    goodToKnow:
      "For emergencies, contact your own embassy or high commission. Check an official source for Kenyan emergency numbers.",
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
];

/**
 * Non-government reminders shown in the journey timeline. They contain no
 * official link and make no promise about fees, timing or eligibility.
 */
export const govReminders: GovReminder[] = [
  {
    id: "reminder-pass-question",
    stage: "before-you-apply",
    title: "Ask before you commit",
    body: passGuidance,
  },
  {
    id: "reminder-host-letter",
    stage: "documents",
    title: "Host and institution letters",
    body: "Your host can give you a placement letter. Students should ask for a letter stamped by their institution. We help you gather the host documents that Immigration asks for.",
  },
  {
    id: "reminder-home-police",
    stage: "documents",
    title: "Home-country police certificate",
    body: "Ask for a police clearance or criminal record certificate from your own country. It is separate from the Kenyan Certificate of Good Conduct.",
  },
  {
    id: "reminder-insurance",
    stage: "health",
    title: "Travel and medical insurance",
    body: "Arrange travel and medical insurance for your full stay. Clinical placements may also need professional indemnity. Check that the policy covers volunteering in Kenya.",
  },
  {
    id: "reminder-arrival",
    stage: "arrival",
    title: "Arrival and conduct",
    body: "Keep printed copies of your documents. Check in with your host on day one. Follow the safeguarding rules and report any concern to your host the same day.",
  },
];

/**
 * Plain-language law explainers. Only items opened and confirmed on Kenya Law
 * are listed. Unverified items stay out of the public page and are tracked in
 * docs/LEGAL-REVIEW.md.
 */
export const laws: LawSource[] = [
  {
    id: "immigration-act",
    title: "Kenya Citizenship and Immigration Act, 2011 and the Regulations, 2012",
    citation: "Cap. 170; Legal Notice 64 of 2012, as amended",
    whatItMeans:
      "People who are not citizens need the correct pass or permission to enter and stay. Immigration decides which one applies.",
    details:
      "The Act and Regulations set the rules for entry, passes, permits and residence. The Regulations have been amended several times. Ask the Department of Immigration Services in writing which pass or permission fits your activity before you travel.",
    links: [
      {
        label: "Read the Act on Kenya Law",
        url: "https://new.kenyalaw.org/akn/ke/act/2011/12/eng@2022-12-31",
      },
      {
        label: "Read the Regulations on Kenya Law",
        url: "https://new.kenyalaw.org/akn/ke/act/ln/2012/64/eng@2025-05-30",
      },
    ],
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "children-act-2022",
    title: "Children Act, 2022 (Cap. 141)",
    citation: "Act No. 29 of 2022",
    whatItMeans:
      "It governs child protection and charitable children's institutions. Existing institutions must move to family-based care by 2032.",
    details:
      "The Act sets out the transition away from institutional care and the rules for children's services. Confirm the current requirements with the National Council for Children's Services before you work with children.",
    links: [
      {
        label: "Read the Act on Kenya Law",
        url: "https://new.kenyalaw.org/akn/ke/act/2022/29/eng@2022-12-31",
      },
    ],
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "medical-act",
    title:
      "Medical Practitioners and Dentists Act (Cap. 253) and Inspection and Licensing Rules, 2022",
    citation: "Cap. 253; Legal Notice 170 of 2022",
    whatItMeans:
      "Foreign medical or dental students and practitioners need a temporary licence or registration before clinical work.",
    details:
      "The Act and Rules cover licensing, inspection and scope of practice. Non-clinical volunteers cannot perform medical procedures. Contact the Kenya Medical Practitioners and Dentists Council before you plan clinical work.",
    links: [
      {
        label: "Read the Act on Kenya Law",
        url: "https://new.kenyalaw.org/akn/ke/act/1977/20/eng@2022-12-31",
      },
      {
        label: "Read the Rules on Kenya Law",
        url: "https://new.kenyalaw.org/akn/ke/act/ln/2022/170/eng@2022-12-31",
      },
    ],
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
  {
    id: "data-protection",
    title:
      "Data Protection Act, 2019 and Registration of Data Controllers and Data Processors Regulations, 2021",
    citation: "Act No. 24 of 2019; Legal Notice 265 of 2021",
    whatItMeans:
      "Karibu Bridge must protect passport and certificate data and register with the Data Commissioner. Volunteers have rights over their data.",
    details:
      "The Act gives people rights over their personal data and sets rules for organisations that process it. Karibu Bridge must register with the Office of the Data Protection Commissioner and handle passport and certificate data securely.",
    links: [
      {
        label: "Read the Act on Kenya Law",
        url: "https://new.kenyalaw.org/akn/ke/act/2019/24/eng@2022-12-31",
      },
      {
        label: "Read the Regulations on Kenya Law",
        url: "https://new.kenyalaw.org/akn/ke/act/ln/2021/265/eng@2022-12-31",
      },
    ],
    lastChecked: "2026-12-20",
    checkedBy: "Karibu Bridge source review",
  },
];

export const publicGovernmentServices = governmentServices.filter(
  (service) => !service.needsVerification,
);

export const publicLaws = laws.filter((law) => !law.needsVerification);

export function getGovService(id: string) {
  return publicGovernmentServices.find((service) => service.id === id);
}

export function servicesByStage(stage: GovStage) {
  return publicGovernmentServices.filter((service) => service.stage === stage);
}

export function remindersByStage(stage: GovStage) {
  return govReminders.filter((reminder) => reminder.stage === stage);
}

/** Return the public services for a placement type, in stage order. */
export function getGovServicesFor(appliesTo: GovAppliesTo) {
  return govStages.flatMap((stage) =>
    publicGovernmentServices.filter(
      (service) =>
        service.stage === stage.id &&
        (service.appliesTo.includes("all") ||
          service.appliesTo.includes(appliesTo)),
    ),
  );
}
