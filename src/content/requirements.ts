import type { CategoryId } from "@/data/categories";
import type { GovAppliesTo } from "@/content/government-services";

export type RequirementCategoryId =
  | "student"
  | "medical"
  | "teaching"
  | "community"
  | "church"
  | "children";

export type RequirementSectionId =
  | "documents"
  | "government"
  | "health"
  | "host";

export type RequirementItem = {
  id: string;
  label: string;
  note?: string;
  required: boolean;
  /** Link to a GovServiceCard anchor on /requirements/government-services. */
  serviceId?: string;
};

export type RequirementSection = {
  id: RequirementSectionId;
  title: string;
  items: RequirementItem[];
};

export type RequirementCategory = {
  id: RequirementCategoryId;
  name: string;
  shortName: string;
  headline: string;
  intro: string;
  /** Wording for the pathway finder card on the hub. */
  pathway: string;
  appliesTo: GovAppliesTo;
  placementCategory: CategoryId;
  safeguarding: boolean;
  clinical: boolean;
  unverifiedNote?: string;
  sections: RequirementSection[];
};

export const sectionTitles: Record<RequirementSectionId, string> = {
  documents: "Documents",
  government: "Government",
  health: "Health and insurance",
  host: "Host",
};

const documents = (items: RequirementItem[]): RequirementSection => ({
  id: "documents",
  title: "Documents",
  items,
});

const government = (items: RequirementItem[]): RequirementSection => ({
  id: "government",
  title: "Government",
  items,
});

const health = (items: RequirementItem[]): RequirementSection => ({
  id: "health",
  title: "Health and insurance",
  items,
});

const host = (items: RequirementItem[]): RequirementSection => ({
  id: "host",
  title: "Host",
  items,
});

export const requirementCategories: RequirementCategory[] = [
  {
    id: "student",
    name: "Student",
    shortName: "Student",
    headline: "Student placement requirements",
    intro:
      "For university students and gap-year volunteers on a short placement inside semester breaks or holidays.",
    pathway:
      "You are a student or on a gap year and want a short placement in school holidays.",
    appliesTo: "student",
    placementCategory: "student",
    safeguarding: false,
    clinical: false,
    sections: [
      documents([
        {
          id: "st-passport",
          label: "Valid passport",
          note: "Check the validity and blank pages required by the official eTA page.",
          required: true,
        },
        {
          id: "st-photos",
          label: "Recent passport photos",
          required: true,
        },
        {
          id: "st-enrolment",
          label: "Proof of enrolment or student ID",
          required: true,
        },
        {
          id: "st-acceptance",
          label: "Host acceptance and invitation letter",
          note: "We help you request this from your host.",
          required: true,
        },
        {
          id: "st-accommodation",
          label: "Proof of accommodation",
          required: true,
        },
        {
          id: "st-funds",
          label: "Proof of funds for your stay",
          required: true,
        },
        {
          id: "st-ticket",
          label: "Return or onward flight ticket",
          required: true,
        },
        {
          id: "st-police",
          label: "Home-country police clearance",
          note: "Required for child-facing placements.",
          required: false,
        },
        {
          id: "st-conduct",
          label: "Signed volunteer code of conduct",
          required: true,
        },
      ]),
      government([
        {
          id: "st-eta",
          label: "Check whether you need an eTA",
          serviceId: "eta",
          required: true,
        },
        {
          id: "st-pass",
          label: "Ask Immigration in writing which pass or permission applies",
          serviceId: "immigration-main",
          required: true,
        },
        {
          id: "st-internship",
          label: "Check whether the Student / Research / Internship Pass may apply",
          serviceId: "internship-pass",
          required: false,
        },
        {
          id: "st-kenyan-police",
          label: "Kenyan police clearance, only if your host or Immigration asks",
          serviceId: "police-clearance",
          required: false,
        },
      ]),
      health([
        {
          id: "st-insurance",
          label: "Travel and medical insurance for the full stay",
          required: true,
        },
        {
          id: "st-vaccines",
          label: "Vaccination records",
          required: true,
        },
        {
          id: "st-emergency",
          label: "Emergency contact details",
          required: true,
        },
      ]),
      host([
        {
          id: "st-host-letter",
          label: "Host letter with your dates and role",
          required: true,
        },
        {
          id: "st-arrival",
          label: "Arrival details sent to your host",
          required: true,
        },
        {
          id: "st-orientation",
          label: "Date for your host orientation",
          required: true,
        },
      ]),
    ],
  },
  {
    id: "medical",
    name: "Medical",
    shortName: "Medical",
    headline: "Medical and health requirements",
    intro:
      "For medical and nursing students on a supervised elective and for qualified clinicians. Clinical work needs Kenyan approval or registration first.",
    pathway:
      "You are a medical or nursing student, doctor, nurse or clinician planning supervised clinical work.",
    appliesTo: "medical",
    placementCategory: "medical",
    safeguarding: false,
    clinical: true,
    unverifiedNote:
      "Nursing Council of Kenya registration for nurses and nursing students is not confirmed yet. We will add the official link when it is verified.",
    sections: [
      documents([
        {
          id: "med-passport",
          label: "Valid passport",
          required: true,
        },
        {
          id: "med-enrolment",
          label: "Degree certificate or proof of enrolment",
          required: true,
        },
        {
          id: "med-licence",
          label: "Current practising licence from your home country",
          note: "If you are already qualified.",
          required: false,
        },
        {
          id: "med-cv",
          label: "Curriculum vitae",
          required: true,
        },
        {
          id: "med-university",
          label: "University or employer letter confirming the elective",
          required: true,
        },
        {
          id: "med-police",
          label: "Home-country police clearance",
          required: true,
        },
        {
          id: "med-conduct",
          label: "Signed code of conduct",
          required: true,
        },
      ]),
      government([
        {
          id: "med-eta",
          label: "Check whether you need an eTA",
          serviceId: "eta",
          required: true,
        },
        {
          id: "med-kmpdc",
          label: "Check KMPDC licensing or registration for foreign medical and dental staff",
          serviceId: "kmpdc",
          required: true,
        },
        {
          id: "med-pass",
          label: "Ask Immigration in writing which pass or permission applies",
          serviceId: "immigration-main",
          required: true,
        },
        {
          id: "med-internship",
          label: "Check whether the Student / Research / Internship Pass may apply",
          serviceId: "internship-pass",
          required: false,
        },
        {
          id: "med-kenyan-police",
          label: "Kenyan police clearance, only if your host or Immigration asks",
          serviceId: "police-clearance",
          required: false,
        },
      ]),
      health([
        {
          id: "med-indemnity",
          label: "Professional indemnity cover",
          required: true,
        },
        {
          id: "med-insurance",
          label: "Travel and medical insurance for the full stay",
          required: true,
        },
        {
          id: "med-vaccines",
          label: "Immunisation record",
          note: "Include hepatitis B and TB screening if your host asks.",
          required: true,
        },
        {
          id: "med-emergency",
          label: "Emergency contact details",
          required: true,
        },
      ]),
      host([
        {
          id: "med-supervisor",
          label: "Named Kenyan supervisor",
          required: true,
        },
        {
          id: "med-supervision-plan",
          label: "Written supervision plan and scope of practice",
          required: true,
        },
        {
          id: "med-host-letter",
          label: "Host invitation letter for your licensing application",
          required: true,
        },
        {
          id: "med-orientation",
          label: "Hospital orientation date",
          required: true,
        },
      ]),
    ],
  },
  {
    id: "teaching",
    name: "Teaching",
    shortName: "Teaching",
    headline: "Teaching and education requirements",
    intro:
      "For volunteers who support teachers in schools, reading clubs or after-school lessons. You work under the class teacher or school lead.",
    pathway:
      "You want to support teachers, reading groups or after-school lessons.",
    appliesTo: "teaching",
    placementCategory: "teaching",
    safeguarding: true,
    clinical: false,
    unverifiedNote:
      "We have not confirmed whether foreign teaching volunteers need registration with the Teachers Service Commission or the Ministry of Education. Confirm with your host and the official body before you travel. This page will be updated when verified.",
    sections: [
      documents([
        {
          id: "teach-passport",
          label: "Valid passport",
          required: true,
        },
        {
          id: "teach-cv",
          label: "CV and two references",
          required: true,
        },
        {
          id: "teach-acceptance",
          label: "Host acceptance and invitation letter",
          required: true,
        },
        {
          id: "teach-accommodation",
          label: "Proof of accommodation",
          required: true,
        },
        {
          id: "teach-funds",
          label: "Proof of funds for your stay",
          required: true,
        },
        {
          id: "teach-ticket",
          label: "Return or onward flight ticket",
          required: true,
        },
        {
          id: "teach-police",
          label: "Home-country police clearance",
          required: true,
        },
        {
          id: "teach-criminal",
          label: "Criminal record certificate",
          note: "If your host or Immigration asks for one.",
          required: false,
        },
        {
          id: "teach-declaration",
          label: "Signed child protection declaration",
          required: true,
        },
      ]),
      government([
        {
          id: "teach-eta",
          label: "Check whether you need an eTA",
          serviceId: "eta",
          required: true,
        },
        {
          id: "teach-pass",
          label: "Ask Immigration in writing which pass or permission applies",
          serviceId: "immigration-main",
          required: true,
        },
        {
          id: "teach-kenyan-police",
          label: "Kenyan police clearance, only if your host or Immigration asks",
          serviceId: "police-clearance",
          required: false,
        },
        {
          id: "teach-children-act",
          label: "Read the Children Act 2022 summary",
          serviceId: "children-act-2022",
          required: false,
        },
      ]),
      health([
        {
          id: "teach-insurance",
          label: "Travel and medical insurance for the full stay",
          required: true,
        },
        {
          id: "teach-vaccines",
          label: "Vaccination records",
          required: true,
        },
        {
          id: "teach-emergency",
          label: "Emergency contact details",
          required: true,
        },
      ]),
      host([
        {
          id: "teach-host-letter",
          label: "Host letter with your role and hours",
          required: true,
        },
        {
          id: "teach-policy",
          label: "Copy of the school child-protection policy",
          required: true,
        },
        {
          id: "teach-supervisor",
          label: "Name of your on-site supervisor",
          required: true,
        },
        {
          id: "teach-arrival",
          label: "Arrival details sent to your host",
          required: true,
        },
      ]),
    ],
  },
  {
    id: "community",
    name: "Community",
    shortName: "Community",
    headline: "Community project requirements",
    intro:
      "For volunteers who join local community organisations on water, sanitation, food distribution, outreach or practical projects.",
    pathway:
      "You want to work on community projects, outreach or practical work with a local organisation.",
    appliesTo: "community",
    placementCategory: "churches-community",
    safeguarding: false,
    clinical: false,
    sections: [
      documents([
        {
          id: "com-passport",
          label: "Valid passport",
          required: true,
        },
        {
          id: "com-cv",
          label: "CV and two references",
          required: true,
        },
        {
          id: "com-acceptance",
          label: "Host acceptance and invitation letter",
          required: true,
        },
        {
          id: "com-accommodation",
          label: "Proof of accommodation",
          required: true,
        },
        {
          id: "com-funds",
          label: "Proof of funds for your stay",
          required: true,
        },
        {
          id: "com-ticket",
          label: "Return or onward flight ticket",
          required: true,
        },
        {
          id: "com-police",
          label: "Home-country police clearance",
          note: "Required if the work includes children.",
          required: false,
        },
        {
          id: "com-conduct",
          label: "Signed volunteer code of conduct",
          required: true,
        },
      ]),
      government([
        {
          id: "com-eta",
          label: "Check whether you need an eTA",
          serviceId: "eta",
          required: true,
        },
        {
          id: "com-pass",
          label: "Ask Immigration in writing which pass or permission applies",
          serviceId: "immigration-main",
          required: true,
        },
        {
          id: "com-efns",
          label: "Use the official eFNS portal if Immigration asks you to apply for a pass",
          serviceId: "efns",
          required: false,
        },
        {
          id: "com-kenyan-police",
          label: "Kenyan police clearance, only if your host or Immigration asks",
          serviceId: "police-clearance",
          required: false,
        },
        {
          id: "com-children-act",
          label: "Read the Children Act 2022 summary if children take part",
          serviceId: "children-act-2022",
          required: false,
        },
      ]),
      health([
        {
          id: "com-insurance",
          label: "Travel and medical insurance for the full stay",
          required: true,
        },
        {
          id: "com-vaccines",
          label: "Vaccination records",
          required: true,
        },
        {
          id: "com-emergency",
          label: "Emergency contact details",
          required: true,
        },
      ]),
      host([
        {
          id: "com-host-letter",
          label: "Host letter with your role and schedule",
          required: true,
        },
        {
          id: "com-accommodation-confirmed",
          label: "Confirmed accommodation and pickup plan",
          required: true,
        },
        {
          id: "com-arrival",
          label: "Arrival details sent to your host",
          required: true,
        },
      ]),
    ],
  },
  {
    id: "church",
    name: "Church or faith group",
    shortName: "Church or faith group",
    headline: "Church and community group requirements",
    intro:
      "For church teams, university groups and friends travelling together. Each member needs their own documents, even on a group trip.",
    pathway:
      "You are travelling as a church, university or community group of five or more people.",
    appliesTo: "church",
    placementCategory: "churches-community",
    safeguarding: true,
    clinical: false,
    sections: [
      documents([
        {
          id: "church-passports",
          label: "Valid passport for each member",
          required: true,
        },
        {
          id: "church-group-letter",
          label: "Group invitation letter from the host",
          required: true,
        },
        {
          id: "church-leader",
          label: "Group leader name and contact details",
          required: true,
        },
        {
          id: "church-list",
          label: "Full group member list",
          required: true,
        },
        {
          id: "church-accommodation",
          label: "Proof of accommodation for the group",
          required: true,
        },
        {
          id: "church-police",
          label: "Home-country police clearance for every member",
          note: "Required if the group takes part in any child-facing activity.",
          required: false,
        },
        {
          id: "church-conduct",
          label: "Signed code of conduct for each member",
          required: true,
        },
      ]),
      government([
        {
          id: "church-eta",
          label: "Check whether each member needs an eTA",
          serviceId: "eta",
          required: true,
        },
        {
          id: "church-pass",
          label: "Ask Immigration in writing which group permission applies",
          serviceId: "immigration-main",
          required: true,
        },
        {
          id: "church-children-act",
          label: "Read the Children Act 2022 summary if children take part",
          serviceId: "children-act-2022",
          required: false,
        },
        {
          id: "church-nccs",
          label: "Check Council guidance for any children's programme",
          serviceId: "nccs",
          required: false,
        },
      ]),
      health([
        {
          id: "church-insurance",
          label: "Travel and medical insurance for each member",
          required: true,
        },
        {
          id: "church-vaccines",
          label: "Vaccination records for each member",
          required: true,
        },
        {
          id: "church-emergency",
          label: "Emergency contact for each member",
          required: true,
        },
      ]),
      host([
        {
          id: "church-host-letter",
          label: "Group invitation letter with a day-by-day plan",
          required: true,
        },
        {
          id: "church-safeguarding",
          label: "Safeguarding briefing for every member",
          required: true,
        },
        {
          id: "church-arrival",
          label: "Arrival details sent to your host",
          required: true,
        },
      ]),
    ],
  },
  {
    id: "children",
    name: "Children and families",
    shortName: "Children and families",
    headline: "Children and families requirements",
    intro:
      "The strictest checks on Karibu Bridge. You work alongside staff at all times. Existing children's institutions must move to family-based care by 2032.",
    pathway:
      "You want to work with children and families. Extra safeguarding checks apply.",
    appliesTo: "children",
    placementCategory: "children-families",
    safeguarding: true,
    clinical: false,
    unverifiedNote:
      "The Children (Charitable Children's Institutions) Regulations, 2024 were found in draft. We do not quote them until their final status is confirmed.",
    sections: [
      documents([
        {
          id: "child-passport",
          label: "Valid passport",
          required: true,
        },
        {
          id: "child-acceptance",
          label: "Host acceptance letter",
          required: true,
        },
        {
          id: "child-police",
          label: "Home-country police clearance certificate",
          required: true,
        },
        {
          id: "child-criminal",
          label: "Criminal record certificate",
          note: "From each country where you lived for two years or more as an adult.",
          required: true,
        },
        {
          id: "child-status",
          label: "Proof of legal status",
          note: "Passport or residence permit for your country of residence.",
          required: true,
        },
        {
          id: "child-references",
          label: "Two professional or academic references",
          required: true,
        },
        {
          id: "child-declaration",
          label: "Signed child protection declaration",
          required: true,
        },
        {
          id: "child-accommodation",
          label: "Proof of accommodation",
          required: true,
        },
        {
          id: "child-funds",
          label: "Proof of funds for your stay",
          required: true,
        },
        {
          id: "child-conduct",
          label: "Signed volunteer code of conduct",
          required: true,
        },
      ]),
      government([
        {
          id: "child-eta",
          label: "Check whether you need an eTA",
          serviceId: "eta",
          required: true,
        },
        {
          id: "child-pass",
          label: "Ask Immigration in writing which pass or permission applies",
          serviceId: "immigration-main",
          required: true,
        },
        {
          id: "child-kenyan-police",
          label: "Kenyan police clearance, only if your host or Immigration asks",
          serviceId: "police-clearance",
          required: false,
        },
        {
          id: "child-children-act",
          label: "Read the Children Act 2022 summary",
          serviceId: "children-act-2022",
          required: true,
        },
        {
          id: "child-nccs",
          label: "Check National Council for Children's Services guidance",
          serviceId: "nccs",
          required: true,
        },
      ]),
      health([
        {
          id: "child-insurance",
          label: "Travel and medical insurance for the full stay",
          required: true,
        },
        {
          id: "child-vaccines",
          label: "Vaccination records",
          required: true,
        },
        {
          id: "child-emergency",
          label: "Emergency contact details",
          required: true,
        },
      ]),
      host([
        {
          id: "child-host-policy",
          label: "Copy of the host child-protection policy",
          required: true,
        },
        {
          id: "child-supervisor",
          label: "Name of your on-site safeguarding lead",
          required: true,
        },
        {
          id: "child-minimum",
          label: "Agreement to respect the host's minimum stay",
          required: true,
        },
        {
          id: "child-induction",
          label: "Safeguarding induction before your first shift",
          required: true,
        },
      ]),
    ],
  },
];

export const requirementCategoryMap = Object.fromEntries(
  requirementCategories.map((category) => [category.id, category]),
) as Record<RequirementCategoryId, RequirementCategory>;

export function isRequirementCategoryId(
  value: string | undefined,
): value is RequirementCategoryId {
  return Boolean(value && value in requirementCategoryMap);
}

export function getRequirementCategory(id: string | undefined) {
  return requirementCategories.find((category) => category.id === id) ?? requirementCategories[0];
}

export function checklistItems(category: RequirementCategory): RequirementItem[] {
  return category.sections.flatMap((section) =>
    section.items.map((item) => ({
      ...item,
      id: `${category.id}-${item.id}`,
    })),
  );
}

export function checklistTotal(category: RequirementCategory) {
  return checklistItems(category).length;
}

export function recommendedRequirementCategory(category: string): RequirementCategoryId {
  switch (category) {
    case "medical":
      return "medical";
    case "teaching":
      return "teaching";
    case "children-families":
      return "children";
    case "churches-community":
      return "community";
    default:
      return "student";
  }
}

export const packingList = [
  "Passport and printed copies of your passport photo page",
  "Printed copies of your eTA approval, host letter and insurance policy",
  "Modest clothes for schools, churches and community projects",
  "Closed shoes for project work and sandals for free time",
  "Refillable water bottle and hand sanitiser",
  "Basic first-aid kit and personal medicines with prescriptions",
  "Universal travel adapter and a power bank",
  "Sun hat, sunscreen and insect repellent",
  "Reusable shopping bag and a small padlock",
  "A notebook for names, addresses and emergency contacts",
];

export const trackerColumns = [
  "Document",
  "Have a copy",
  "Shared with host",
  "Notes",
];
