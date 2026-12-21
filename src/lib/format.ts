export function durationLabel(minWeeks: number, maxWeeks: number) {
  return minWeeks === maxWeeks
    ? `${minWeeks} ${minWeeks === 1 ? "week" : "weeks"}`
    : `${minWeeks}–${maxWeeks} weeks`;
}

export function formatLongDate(iso: string) {
  if (!iso) return "";
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
