import {
  BedDouble,
  BookOpen,
  Church,
  Compass,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { CategoryId } from "@/data/categories";
import type { RequirementCategoryId } from "@/content/requirements";

export const categoryIcons: Record<CategoryId, LucideIcon> = {
  medical: Stethoscope,
  teaching: BookOpen,
  "children-families": HeartHandshake,
  "churches-community": Church,
  student: GraduationCap,
};

export const requirementIcons: Record<RequirementCategoryId, LucideIcon> = {
  student: GraduationCap,
  medical: Stethoscope,
  teaching: BookOpen,
  community: HandHeart,
  church: Church,
  children: HeartHandshake,
};

export const accommodationIcon: LucideIcon = BedDouble;
export const tourIcon: LucideIcon = Compass;
