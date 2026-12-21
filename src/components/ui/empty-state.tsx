import type { ReactNode } from "react";

/** Empty state with honest next steps. */
export function EmptyState({
  title,
  body,
  children,
  className = "",
}: {
  title: string;
  body: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`card min-w-0 p-8 text-center ${className}`}>
      <h2 className="h3 [overflow-wrap:anywhere]">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
        {body}
      </p>
      {children ? (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}
