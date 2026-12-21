import type { CategoryId } from "@/data/categories";

/**
 * Extra detail for each volunteer area.
 *
 * RevealCard shows these lines on the homepage. The placements page shows the
 * same lines when the category filter is active, so no fact is hover-only.
 *
 * LEGAL-REVIEW: the licensing, police clearance and immigration pass lines
 * below are guidance, not legal advice. Keep them aligned with
 * docs/LEGAL-REVIEW.md and the requirement checklists in
 * src/content/requirements.ts.
 */
export const categoryGuidance: Record<CategoryId, string[]> = {
  medical: [
    "Typical help: clinic support, health education, administration.",
    // LEGAL-REVIEW: clinical licensing and supervision rule. Confirm wording
    // with the KMPDC source review before launch.
    "Clinical work needs the right Kenyan licence and supervision.",
    // LEGAL-REVIEW: scope-of-practice rule. Same wording as /safety.
    "Non-clinical volunteers do not perform medical procedures.",
  ],
  teaching: [
    "Typical help: classroom support, reading clubs, after-school lessons.",
    "You work beside local teachers.",
    "Usual documents: CV, references and a police clearance.",
  ],
  "children-families": [
    // LEGAL-REVIEW: safeguarding and clearance rules. Same wording as the
    // SafeguardingCard and /safety.
    "Registered programmes only, with police clearance and supervised access at all times.",
    "We do not list very short child-facing placements.",
    "Respect the host's minimum stay and age rule.",
  ],
  "churches-community": [
    "Typical help: outreach, food programmes, building and skills projects.",
    "You do not need to share the faith.",
  ],
  student: [
    "For electives, internships and gap periods.",
    "You will usually need a letter from your institution.",
    // LEGAL-REVIEW: pass guidance. Confirm with the Department of Immigration
    // Services before launch.
    "A student or internship pass may apply. Confirm with Immigration.",
  ],
};
