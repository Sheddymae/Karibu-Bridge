/**
 * One step in the requirements journey. Used in the desktop horizontal
 * stepper and the mobile vertical stage list.
 */
export function StepperItem({
  index,
  label,
  href,
  active = false,
}: {
  index: number;
  label: string;
  href: string;
  active?: boolean;
}) {
  return (
    <li className="min-w-0 flex-1">
      <a
        href={href}
        aria-current={active ? "step" : undefined}
        className={`group flex h-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          active
            ? "bg-primary-light text-primary-dark"
            : "text-ink hover:bg-primary-light/60"
        }`}
      >
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
            active
              ? "bg-primary text-white"
              : "bg-primary-light text-primary-dark"
          }`}
          aria-hidden="true"
        >
          {index}
        </span>
        <span className="min-w-0 text-sm font-semibold leading-snug [overflow-wrap:anywhere]">
          {label}
        </span>
      </a>
    </li>
  );
}
