export type FeeRow = {
  item: string;
  paidTo: string;
  amount: string;
  covers?: string;
};

/**
 * Full fee breakdown. Amounts stay as [X] placeholders until the founder
 * confirms them and supplies a full breakdown.
 */
export function FeeBreakdownCard({
  rows,
  total,
  totalLabel = "Total",
  note,
  refundHref = "/fees#refund-policy",
  title,
  headingLevel = 3,
  className = "",
}: {
  rows: FeeRow[];
  total: string;
  totalLabel?: string;
  note?: string;
  refundHref?: string;
  title?: string;
  headingLevel?: 2 | 3;
  className?: string;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className={`card @container min-w-0 p-6 ${className}`}>
      {title ? (
        <Heading className="h3 [overflow-wrap:anywhere]">{title}</Heading>
      ) : null}
      <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line @md:hidden">
        {rows.map((row) => (
          <li key={row.item} className="p-3.5">
            <div className="flex items-start justify-between gap-3">
              <p className="min-w-0 text-sm font-medium text-ink [overflow-wrap:anywhere]">
                {row.item}
              </p>
              <p className="shrink-0 whitespace-nowrap text-right text-sm font-semibold text-ink">
                {row.amount}
              </p>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
              Paid to {row.paidTo}
            </p>
            {row.covers ? (
              <p className="mt-1 text-[13px] leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
                What this covers: {row.covers}
              </p>
            ) : null}
          </li>
        ))}
        <li className="flex items-center justify-between gap-3 bg-background p-3.5 text-base font-semibold text-ink">
          <span>{totalLabel}</span>
          <span className="whitespace-nowrap">{total}</span>
        </li>
      </ul>
      <div className="mt-4 hidden overflow-hidden rounded-xl border border-line @md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Fee breakdown with item, who is paid and amount
          </caption>
          <thead className="bg-background">
            <tr>
              <th scope="col" className="px-3 py-2.5 font-semibold text-ink">
                Item
              </th>
              <th scope="col" className="px-3 py-2.5 font-semibold text-ink">
                Who is paid
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 text-right font-semibold text-ink"
              >
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className="border-t border-line align-top">
                <th
                  scope="row"
                  className="px-3 py-3 font-medium text-ink [overflow-wrap:anywhere]"
                >
                  {row.item}
                  {row.covers ? (
                    <span className="mt-1 block text-[13px] font-normal leading-relaxed text-ink-muted">
                      What this covers: {row.covers}
                    </span>
                  ) : null}
                </th>
                <td className="px-3 py-3 text-ink-muted [overflow-wrap:anywhere]">
                  {row.paidTo}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-right font-semibold text-ink">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-line bg-background">
              <th
                scope="row"
                colSpan={2}
                className="px-3 py-3 text-base font-semibold text-ink"
              >
                {totalLabel}
              </th>
              <td className="whitespace-nowrap px-3 py-3 text-right text-base font-semibold text-ink">
                {total}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      {note ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
          {note}
        </p>
      ) : null}
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Read the{" "}
        <a
          href={refundHref}
          className="font-semibold text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          refund policy
        </a>
        .
      </p>
    </section>
  );
}
