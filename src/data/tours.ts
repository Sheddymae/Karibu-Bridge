export type TourPriceRow = {
  item: string;
  amount: string;
};

export type Tour = {
  slug: string;
  title: string;
  tag: "Safari" | "Coast break";
  days: number;
  nights: number;
  summary: string;
  highlights: string[];
  includes: string[];
  startPoint: string;
  bestTime: string;
  operatorName: string;
  operatorLicence: string;
  operatedByFounder: boolean;
  priceBreakdown: TourPriceRow[];
  priceTotal: string;
  verificationStatus: "sample" | "verified";
  verifiedAt: string | null;
};

export const tours: Tour[] = [
  {
    slug: "tsavo-east-safari-break",
    title: "Tsavo East safari break",
    tag: "Safari",
    days: 3,
    nights: 2,
    summary:
      "See elephants and lions in the red earth of Tsavo East between placements. A classic first safari, close to the coast.",
    highlights: [
      "Game drives in Tsavo East National Park",
      "Elephants at Aruba Dam and the Galana River",
      "Lugard Falls viewpoint",
      "Lodge stay inside the park",
    ],
    includes: [
      "Park entry fees",
      "Safari vehicle with pop-up roof",
      "English-speaking driver-guide",
      "Two nights in a lodge",
      "All meals and drinking water",
      "Pickup from Mombasa or Voi",
    ],
    startPoint: "Mombasa or Voi",
    bestTime: "June to October, January to February",
    operatorName: "[Tour operator name]",
    operatorLicence: "[Tour licence number]",
    operatedByFounder: false,
    priceBreakdown: [
      { item: "Park entry fees", amount: "[X]" },
      { item: "Safari vehicle, fuel and guide", amount: "[X]" },
      { item: "Lodge accommodation", amount: "[X]" },
      { item: "Meals and drinking water", amount: "[X]" },
    ],
    priceTotal: "[X]",
    verificationStatus: "sample",
    verifiedAt: null,
  },
  {
    slug: "diani-coast-break",
    title: "Diani coast break",
    tag: "Coast break",
    days: 3,
    nights: 2,
    summary:
      "Rest on Diani's white sand, swim in the Indian Ocean and take a dhow cruise to Kisite-Mpunguti for snorkelling.",
    highlights: [
      "Two full days on Diani Beach",
      "Dhow cruise and snorkelling at Kisite-Mpunguti",
      "Sunset at the beach with a local guide",
      "Free morning for rest or kite school",
    ],
    includes: [
      "Two nights in a partner guesthouse",
      "Breakfast and dinner",
      "Dhow trip with snorkelling gear",
      "Marine park fees",
      "Transfers within Diani",
      "Local guide",
    ],
    startPoint: "Diani (pickup from Mombasa available)",
    bestTime: "All year, best from December to March",
    operatorName: "[Tour operator name]",
    operatorLicence: "[Tour licence number]",
    operatedByFounder: false,
    priceBreakdown: [
      { item: "Marine park fees", amount: "[X]" },
      { item: "Dhow trip, gear and guide", amount: "[X]" },
      { item: "Guesthouse accommodation", amount: "[X]" },
      { item: "Breakfast and dinner", amount: "[X]" },
    ],
    priceTotal: "[X]",
    verificationStatus: "sample",
    verifiedAt: null,
  },
  {
    slug: "amboseli-kilimanjaro-view",
    title: "Amboseli and Kilimanjaro view",
    tag: "Safari",
    days: 3,
    nights: 2,
    summary:
      "Elephants below Kilimanjaro. Classic Amboseli game drives with a guide, from Nairobi or the Namanga border.",
    highlights: [
      "Amboseli National Park game drives",
      "Observation Hill viewpoint",
      "Kilimanjaro views at dawn (weather permitting)",
      "Optional Maasai village visit",
    ],
    includes: [
      "Park entry fees",
      "Four-wheel-drive safari vehicle",
      "English-speaking driver-guide",
      "Two nights in a safari lodge",
      "All meals and drinking water",
      "Pickup from Nairobi or Namanga",
    ],
    startPoint: "Nairobi or Namanga",
    bestTime: "June to October, January to February",
    operatorName: "[Tour operator name]",
    operatorLicence: "[Tour licence number]",
    operatedByFounder: false,
    priceBreakdown: [
      { item: "Park entry fees", amount: "[X]" },
      { item: "Safari vehicle, fuel and guide", amount: "[X]" },
      { item: "Safari lodge accommodation", amount: "[X]" },
      { item: "All meals and drinking water", amount: "[X]" },
    ],
    priceTotal: "[X]",
    verificationStatus: "sample",
    verifiedAt: null,
  },
  {
    slug: "maasai-mara-weekend",
    title: "Maasai Mara safari weekend",
    tag: "Safari",
    days: 4,
    nights: 3,
    summary:
      "The classic Mara grasslands. Game drives and, in season, the great migration. A good add-on after a Nairobi placement.",
    highlights: [
      "Game drives for the Big Five",
      "Mara River crossing points (July to October)",
      "Maasai community visit",
      "Optional hot-air balloon safari",
    ],
    includes: [
      "Park entry fees",
      "Four-wheel-drive safari vehicle",
      "English-speaking driver-guide",
      "Three nights in a tented camp or lodge",
      "All meals and drinking water",
      "Pickup from Nairobi",
    ],
    startPoint: "Nairobi",
    bestTime: "July to October (migration), all year for game",
    operatorName: "[Tour operator name]",
    operatorLicence: "[Tour licence number]",
    operatedByFounder: false,
    priceBreakdown: [
      { item: "Park entry fees", amount: "[X]" },
      { item: "Safari vehicle, fuel and guide", amount: "[X]" },
      { item: "Tented camp or lodge", amount: "[X]" },
      { item: "All meals and drinking water", amount: "[X]" },
    ],
    priceTotal: "[X]",
    verificationStatus: "sample",
    verifiedAt: null,
  },
];
