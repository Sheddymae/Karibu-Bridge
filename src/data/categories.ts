export type CategoryId =
  | "medical"
  | "teaching"
  | "children-families"
  | "churches-community"
  | "student";

export type Category = {
  id: CategoryId;
  name: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    id: "medical",
    name: "Medical and health",
    blurb:
      "Supervised electives for medical and nursing students and licensed clinicians, under a named Kenyan supervisor.",
  },
  {
    id: "teaching",
    name: "Teaching and education",
    blurb:
      "Support teachers in primary and secondary schools, reading clubs and after-school lessons.",
  },
  {
    id: "children-families",
    name: "Children and families",
    blurb:
      "Work alongside staff at registered children's homes and family services. Extra safeguarding checks apply.",
  },
  {
    id: "churches-community",
    name: "Churches and community",
    blurb:
      "Serve with local churches and community organisations on outreach, food distribution and practical projects.",
  },
  {
    id: "student",
    name: "Student placements",
    blurb:
      "Short placements for university students and gap-year volunteers, inside semester breaks and holidays.",
  },
];

export const categoryMap = Object.fromEntries(
  categories.map((category) => [category.id, category]),
) as Record<CategoryId, Category>;

export function isCategoryId(value: string | undefined): value is CategoryId {
  return Boolean(value && value in categoryMap);
}
