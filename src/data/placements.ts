import type { CategoryId } from "@/data/categories";

export type Region = "Coast" | "Nairobi" | "Maasai Mara";

export type VerificationStatus = "sample" | "verified";

export type Placement = {
  slug: string;
  title: string;
  hostName: string;
  hostType: string;
  registrationNumber: string;
  category: CategoryId;
  region: Region;
  town: string;
  county: string;
  durationMinWeeks: number;
  durationMaxWeeks: number;
  summary: string;
  aboutHost: string;
  dailyWork: string[];
  requirements: string[];
  included: string[];
  notIncluded: string[];
  childFacing: boolean;
  clinical: boolean;
  /** Sample listings stay labelled "Sample listing" and never show a Verified badge. */
  verificationStatus: VerificationStatus;
  /** ISO date, set only when verificationStatus is "verified". */
  verifiedAt: string | null;
  featured?: boolean;
  /** Confirmed price text only, for example "US$[X]". Hidden when absent. */
  priceFrom?: string | null;
};

export const regions: Region[] = ["Coast", "Nairobi", "Maasai Mara"];

export const placements: Placement[] = [
  {
    slug: "kilifi-primary-school-support",
    title: "Primary school support in Kilifi",
    hostName: "Bahari Primary School",
    hostType: "Registered public primary school",
    registrationNumber: "MIN-EDU/KLF/0241",
    category: "teaching",
    region: "Coast",
    town: "Kilifi",
    county: "Kilifi County",
    durationMinWeeks: 2,
    durationMaxWeeks: 8,
    summary:
      "Help teachers with reading, maths and sports at a friendly village school about 10 minutes from Kilifi town.",
    aboutHost:
      "Bahari Primary School serves about 420 pupils from nearby villages. The head teacher and class teachers welcome volunteers who can stay for at least two weeks. You support lessons and small groups. You do not lead a class alone.",
    dailyWork: [
      "Support small reading groups in English and Kiswahili",
      "Help with maths practice and the homework club",
      "Lead sports, art or music after class",
      "Plan lessons together with the class teacher",
    ],
    requirements: [
      "Age 18 or older",
      "Police clearance certificate from your home country",
      "Travel and medical insurance",
      "Two references",
      "Signed child protection declaration",
    ],
    included: [
      "Airport pickup in Mombasa",
      "Host-family stay options nearby (rate confirmed by the host)",
      "School orientation on your first day",
      "Local SIM card and safety briefing",
    ],
    notIncluded: [
      "Flights, visa or ETA fees",
      "Travel and medical insurance",
      "Daily meals outside your host stay",
    ],
    childFacing: true,
    clinical: false,
    verificationStatus: "sample",
    verifiedAt: null,
    featured: true,
  },
  {
    slug: "mombasa-childrens-home-care",
    title: "Care and play at a children's home in Mombasa",
    hostName: "Pwani Children's Home",
    hostType: "Registered children's home",
    registrationNumber: "MIN-LAB/MBA/0187",
    category: "children-families",
    region: "Coast",
    town: "Mombasa",
    county: "Mombasa County",
    durationMinWeeks: 4,
    durationMaxWeeks: 12,
    summary:
      "Join care staff at a registered children's home. Help with homework, play and daily routines under staff supervision.",
    aboutHost:
      "Pwani Children's Home cares for children aged 4 to 17 in a family-style home in the Nyali area. The home is registered with the Department of Children's Services. A senior care worker supervises every volunteer shift.",
    dailyWork: [
      "Help children with homework and reading",
      "Organise games, art and weekend activities",
      "Support life-skills sessions for older children",
      "Help with meal times and school preparation",
    ],
    requirements: [
      "Age 21 or older",
      "Police clearance certificate from your home country",
      "Criminal record certificate from your country of residence",
      "Proof of legal status (passport or residence permit)",
      "Travel and medical insurance",
      "Two references and a video interview",
      "Minimum stay of 4 weeks",
    ],
    included: [
      "Airport pickup in Mombasa",
      "Safeguarding induction before arrival",
      "Local SIM card and safety briefing",
      "Option to stay with a screened host family",
    ],
    notIncluded: [
      "Flights, visa or ETA fees",
      "Travel and medical insurance",
      "Accommodation and meals",
    ],
    childFacing: true,
    clinical: false,
    verificationStatus: "sample",
    verifiedAt: null,
    featured: false,
  },
  {
    slug: "mombasa-clinical-elective",
    title: "Clinical elective at a coastal level-4 hospital",
    hostName: "Tudor Bay Community Hospital",
    hostType: "Level 4 hospital (teaching partner)",
    registrationNumber: "MIN-HEA/MBA/0312",
    category: "medical",
    region: "Coast",
    town: "Mombasa",
    county: "Mombasa County",
    durationMinWeeks: 4,
    durationMaxWeeks: 12,
    summary:
      "Supervised clinical elective for medical and nursing students and licensed clinicians. You work under a Kenyan consultant at all times.",
    aboutHost:
      "Tudor Bay Community Hospital serves families across Mombasa County. The hospital takes a small number of visiting students and clinicians each term. A named Kenyan consultant supervises every elective. Non-clinical volunteers do not join clinical duties.",
    dailyWork: [
      "Join ward rounds with the supervising consultant",
      "Observe outpatient and maternal health clinics",
      "Take part in case discussions and teaching sessions",
      "Help with community health outreach with nursing staff",
    ],
    requirements: [
      "Proof of enrolment or a current practising licence from your home country",
      "University or employer letter confirming the elective",
      "Approval or registration from the relevant Kenyan professional council",
      "CV and two references",
      "Police clearance certificate",
      "Professional indemnity and travel insurance",
      "Immunisation record, including hepatitis B and TB screening",
      "Minimum stay of 4 weeks",
    ],
    included: [
      "Hospital orientation on your first day",
      "Named clinical supervisor",
      "Invitation letter for your licensing application",
      "Airport pickup in Mombasa",
    ],
    notIncluded: [
      "Flights, ETA or permit fees",
      "Professional registration fees",
      "Professional indemnity and travel insurance",
      "Accommodation and meals",
    ],
    childFacing: false,
    clinical: true,
    verificationStatus: "sample",
    verifiedAt: null,
    featured: true,
  },
  {
    slug: "kilifi-community-water-project",
    title: "Community water and sanitation project in rural Kilifi",
    hostName: "Kisima Bora Community Trust",
    hostType: "Registered community-based organisation",
    registrationNumber: "NGO-CBO/KLF/0455",
    category: "churches-community",
    region: "Coast",
    town: "Kaloleni, Kilifi",
    county: "Kilifi County",
    durationMinWeeks: 2,
    durationMaxWeeks: 6,
    summary:
      "Work with local masons and self-help groups to build rainwater tanks, repair hand pumps and run hygiene lessons.",
    aboutHost:
      "Kisima Bora Community Trust is run by people from the villages it serves. The trust works with schools and women's groups on safe water and sanitation. Volunteers help the team. Local masons and group leaders direct the work.",
    dailyWork: [
      "Assist local masons with rainwater tank construction",
      "Help survey and repair community hand pumps",
      "Run hand-washing and hygiene sessions at schools",
      "Record project data for the trust's reports",
    ],
    requirements: [
      "Age 18 or older",
      "Police clearance certificate",
      "Travel and medical insurance",
      "Tetanus vaccination up to date (recommended)",
      "Comfort working outdoors in hot weather",
    ],
    included: [
      "Airport pickup in Mombasa",
      "Project orientation and safety briefing",
      "Local SIM card",
      "Homestay options in Kaloleni",
    ],
    notIncluded: [
      "Flights, visa or ETA fees",
      "Travel and medical insurance",
      "Accommodation and meals",
    ],
    childFacing: false,
    clinical: false,
    verificationStatus: "sample",
    verifiedAt: null,
    featured: false,
  },
  {
    slug: "nairobi-community-learning-hub",
    title: "After-school learning hub in Nairobi",
    hostName: "Tumaini Learning Hub",
    hostType: "Registered community learning centre",
    registrationNumber: "NGO-CBO/NRB/0733",
    category: "teaching",
    region: "Nairobi",
    town: "Kawangware, Nairobi",
    county: "Nairobi County",
    durationMinWeeks: 3,
    durationMaxWeeks: 12,
    summary:
      "Support after-school lessons, computer basics and mentoring for secondary school students in Nairobi.",
    aboutHost:
      "Tumaini Learning Hub runs free after-school classes for about 90 students from nearby estates. The centre is led by local teachers and is registered as a community-based organisation. Volunteers support small classes under teacher supervision.",
    dailyWork: [
      "Tutor small groups in maths, English and science",
      "Teach basic computer skills in the computer room",
      "Help with exam revision and study plans",
      "Give career talks and mentoring sessions",
    ],
    requirements: [
      "Age 18 or older",
      "Police clearance certificate",
      "Travel and medical insurance",
      "Two references",
      "Signed child protection declaration",
      "Minimum stay of 3 weeks",
    ],
    included: [
      "Airport pickup at Nairobi (JKIA)",
      "Orientation with the centre manager",
      "Local SIM card and safety briefing",
      "Guesthouse and host-family options",
    ],
    notIncluded: [
      "Flights, ETA or permit fees",
      "Travel and medical insurance",
      "Accommodation and meals",
    ],
    childFacing: true,
    clinical: false,
    verificationStatus: "sample",
    verifiedAt: null,
    featured: true,
  },
  {
    slug: "maasai-mara-community-school",
    title: "Community school and sports project in the Maasai Mara",
    hostName: "Enkare Community School",
    hostType: "Registered community school",
    registrationNumber: "MIN-EDU/NRK/0918",
    category: "teaching",
    region: "Maasai Mara",
    town: "Talek, Narok",
    county: "Narok County",
    durationMinWeeks: 4,
    durationMaxWeeks: 8,
    summary:
      "Teach, coach and support the school farm at a community school near the Maasai Mara.",
    aboutHost:
      "Enkare Community School is run by the local community near the Talek gate of the Maasai Mara. It serves children from pastoralist families. The school asks for a four-week minimum so volunteers can settle in and finish what they start.",
    dailyWork: [
      "Support English and reading lessons",
      "Coach football, athletics and netball",
      "Help with the school garden and lunch programme",
      "Run evening adult literacy classes",
    ],
    requirements: [
      "Age 21 or older",
      "Police clearance certificate",
      "Travel and medical insurance",
      "Two references",
      "Signed child protection declaration",
      "Minimum stay of 4 weeks",
    ],
    included: [
      "Pickup from Narok or Nairobi",
      "School orientation and cultural briefing",
      "Simple on-site accommodation option",
      "Local SIM card and safety briefing",
    ],
    notIncluded: [
      "Flights, visa or ETA fees",
      "Travel and medical insurance",
      "Safari park fees",
    ],
    childFacing: true,
    clinical: false,
    verificationStatus: "sample",
    verifiedAt: null,
    featured: false,
  },
  {
    slug: "mombasa-church-community-outreach",
    title: "Church-led community outreach in Mombasa",
    hostName: "Pwani Hope Fellowship",
    hostType: "Registered church and community organisation",
    registrationNumber: "CSO/MBA/0520",
    category: "churches-community",
    region: "Coast",
    town: "Likoni, Mombasa",
    county: "Mombasa County",
    durationMinWeeks: 1,
    durationMaxWeeks: 4,
    summary:
      "Serve with a local congregation on food distribution, home visits and the children's Sunday programme. Open to volunteers of any faith.",
    aboutHost:
      "Pwani Hope Fellowship is a local church that runs a weekly food bank and a Sunday children's programme in Likoni. Volunteers of any faith or none are welcome. The children's programme is always led by trained church staff.",
    dailyWork: [
      "Pack and distribute food and clothing with the team",
      "Visit older people at home with church elders",
      "Help staff run the children's Sunday programme",
      "Lead or support simple skills workshops",
    ],
    requirements: [
      "Age 18 or older",
      "Police clearance certificate (children's programme)",
      "Travel and medical insurance",
      "Two references",
      "Signed child protection declaration",
    ],
    included: [
      "Airport pickup in Mombasa",
      "Team orientation and safeguarding briefing",
      "Local SIM card",
      "Host-family stay options",
    ],
    notIncluded: [
      "Flights, visa or ETA fees",
      "Travel and medical insurance",
      "Accommodation and meals",
    ],
    childFacing: true,
    clinical: false,
    verificationStatus: "sample",
    verifiedAt: null,
    featured: false,
  },
];

export function getPlacement(slug: string) {
  return placements.find((placement) => placement.slug === slug);
}

export function isVerified(placement: Placement) {
  return (
    placement.verificationStatus === "verified" &&
    Boolean(placement.verifiedAt)
  );
}
