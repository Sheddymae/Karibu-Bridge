import type { Region } from "@/data/placements";

export type Accommodation = {
  slug: string;
  name: string;
  type: "Guesthouse" | "Host family";
  town: string;
  region: Region;
  minNights: number;
  summary: string;
  amenities: string[];
  near: string;
  /** Distance to the nearest placement. Keep [X] until measured. */
  distance: string;
  /** Null means the partner has not confirmed a price yet. */
  priceFrom: string | null;
  priceUnit: "night" | "week";
  /** Sample listings never show a verified partner date. */
  verificationStatus: "sample" | "verified";
  verifiedAt: string | null;
};

export const accommodations: Accommodation[] = [
  {
    slug: "bahari-view-guesthouse",
    name: "Bahari View Guesthouse",
    type: "Guesthouse",
    town: "Kilifi",
    region: "Coast",
    minNights: 3,
    summary:
      "Simple, clean rooms with breakfast and a breezy veranda, close to Bahari Primary School.",
    amenities: [
      "Breakfast included",
      "Wi-Fi",
      "Hot shower",
      "Shared kitchen",
      "Fan",
      "24-hour security",
    ],
    near: "Bahari Primary School and the Kilifi water project",
    distance: "[X] minutes from Bahari Primary School",
    priceFrom: null,
    priceUnit: "night",
    verificationStatus: "sample",
    verifiedAt: null,
  },
  {
    slug: "mama-zawadi-host-family",
    name: "Mama Zawadi Host Family",
    type: "Host family",
    town: "Nyali, Mombasa",
    region: "Coast",
    minNights: 7,
    summary:
      "A warm Swahili home with a private room, home-cooked dinners and a host who knows Mombasa well.",
    amenities: [
      "Private room",
      "Breakfast and dinner",
      "Wi-Fi",
      "Laundry",
      "Family home",
      "Pickup help",
    ],
    near: "Children and family placements and the Mombasa clinical elective",
    distance: "[X] minutes from Mombasa placements",
    priceFrom: null,
    priceUnit: "night",
    verificationStatus: "sample",
    verifiedAt: null,
  },
  {
    slug: "diani-palm-cottages",
    name: "Diani Palm Cottages",
    type: "Guesthouse",
    town: "Diani",
    region: "Coast",
    minNights: 2,
    summary:
      "Beachside cottages to rest between placements or to start a coast break. A short walk to the white sand.",
    amenities: [
      "Pool",
      "Beach nearby",
      "Wi-Fi",
      "Breakfast",
      "Kitchenette",
      "Veranda",
    ],
    near: "Diani coast break add-on",
    distance: "[X] minutes from the Diani coast break start point",
    priceFrom: null,
    priceUnit: "night",
    verificationStatus: "sample",
    verifiedAt: null,
  },
  {
    slug: "watamu-creek-homestay",
    name: "Watamu Creek Homestay",
    type: "Host family",
    town: "Watamu",
    region: "Coast",
    minNights: 5,
    summary:
      "A quiet family home near Mida Creek, a good base for early starts on the coast.",
    amenities: [
      "Private room",
      "Breakfast",
      "Bicycle",
      "Wi-Fi",
      "Fan",
      "Garden",
    ],
    near: "Watamu and Mida Creek",
    distance: "[X] minutes from the nearest coast project",
    priceFrom: null,
    priceUnit: "night",
    verificationStatus: "sample",
    verifiedAt: null,
  },
];
