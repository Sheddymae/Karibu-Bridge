import { redirect } from "next/navigation";

/** The old checklist route now lives under /requirements/checklist. */
export default async function ChecklistRedirect({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const target = params.type
    ? `/requirements/checklist?type=${encodeURIComponent(params.type)}`
    : "/requirements/checklist";
  redirect(target);
}
