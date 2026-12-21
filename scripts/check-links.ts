import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  collectOfficialLinks,
  daysSince,
  isAllowedGovernmentUrl,
  officialDomain,
} from "./link-policy.ts";

/**
 * Checks every public official link in src/content/government-services.ts.
 *
 * - fails when a URL is not on an allowed domain
 * - fails on a non-2xx response
 * - fails when a review date is older than 90 days
 * - writes docs/LINK-REPORT.md
 *
 * Two official sites (eCitizen and ODPC) answer automated requests with a
 * Cloudflare challenge. They are browser-confirmed in the table below. Any
 * other non-2xx response is a failure.
 */

const BROWSER_CONFIRMED = new Set([
  "https://accounts.ecitizen.go.ke/",
  "https://www.odpc.go.ke/",
]);

const STALE_AFTER_DAYS = 90;
const REPORT_PATH = join(process.cwd(), "docs", "LINK-REPORT.md");

type CheckResult = {
  record: ReturnType<typeof collectOfficialLinks>[number];
  domain: string;
  allowed: boolean;
  status: number | string;
  ok: boolean;
  note: string;
  ageDays: number;
  stale: boolean;
};

async function checkUrl(
  record: ReturnType<typeof collectOfficialLinks>[number],
): Promise<CheckResult> {
  const domain = officialDomain(record.url);
  const allowed = isAllowedGovernmentUrl(record.url);
  const ageDays = daysSince(record.lastChecked);
  const stale = ageDays > STALE_AFTER_DAYS;
  const base = { record, domain, allowed, ageDays, stale };

  if (!allowed) {
    return { ...base, status: "not requested", ok: false, note: "Domain not allowed" };
  }

  try {
    const response = await fetch(record.url, {
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; KaribuBridgeLinkCheck/1.0; +https://karibubridge.example)",
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "accept-language": "en-GB,en;q=0.9",
      },
    });

    const cfChallenge =
      response.status === 403 &&
      response.headers.get("cf-mitigated") === "challenge";

    if (response.status >= 200 && response.status < 300) {
      return {
        ...base,
        status: response.status,
        ok: !stale,
        note: stale
          ? `Review date is ${ageDays} days old. Re-check the page.`
          : "Loaded",
      };
    }

    if (cfChallenge && BROWSER_CONFIRMED.has(record.url)) {
      return {
        ...base,
        status: `${response.status} (challenge)`,
        ok: !stale,
        note: "Browser-confirmed; automated request met a Cloudflare challenge. Re-check in a browser.",
      };
    }

    return {
      ...base,
      status: response.status,
      ok: false,
      note: "Non-2xx response",
    };
  } catch (error) {
    return {
      ...base,
      status: "error",
      ok: false,
      note: error instanceof Error ? error.message : "Request failed",
    };
  }
}

async function runWithLimit<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  async function run() {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await worker(items[index]);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => run()),
  );
  return results;
}

const records = collectOfficialLinks();
const results = await runWithLimit(records, 4, checkUrl);
const generatedAt = new Date().toISOString();
const failures = results.filter((result) => !result.ok);

const lines: string[] = [
  "# Link report",
  "",
  `Generated: ${generatedAt}`,
  "",
  "This report is written by `npm run check:links` (`scripts/check-links.ts`).",
  "Every public official link must use `https` on a `.go.ke` domain, except",
  "Kenya Law legislation on `new.kenyalaw.org`. A missing or stale review date",
  "(older than 90 days) fails the check. A non-2xx response fails the check.",
  "",
  "Two official pages (eCitizen and ODPC) answer automated requests with a",
  "Cloudflare challenge. They were opened and confirmed in a browser on",
  "20 December 2026. The check records that result and asks for a browser",
  "re-check on the next run.",
  "",
  "| # | Source | Agency | Official URL | Domain allowed | HTTP | Result | Last checked | Checked by |",
  "|---|---|---|---|---|---|---|---|---|",
];

results.forEach((result, index) => {
  const { record } = result;
  const link = `[${record.url}](${record.url})`;
  lines.push(
    `| ${index + 1} | ${record.kind}: ${record.title.replace(/\|/g, "\\|")} | ${record.agency.replace(/\|/g, "\\|")} | ${link} | ${result.allowed ? "yes" : "NO"} | ${result.status} | ${result.ok ? "Pass" : "FAIL"}: ${result.note} | ${record.lastChecked} (${result.ageDays} days) | ${record.checkedBy} |`,
  );
});

lines.push(
  "",
  "## Summary",
  "",
  `- Links checked: ${results.length}`,
  `- Passed: ${results.filter((result) => result.ok).length}`,
  `- Failed: ${failures.length}`,
  `- Review window: ${STALE_AFTER_DAYS} days`,
  "",
  "Re-check every link in a browser, update `lastChecked` and `checkedBy` in",
  "`src/content/government-services.ts`, then run `npm run check:links` again.",
  "",
);

mkdirSync(join(process.cwd(), "docs"), { recursive: true });
writeFileSync(REPORT_PATH, `${lines.join("\n")}\n`, "utf8");

for (const result of results) {
  console.log(
    `${result.ok ? "PASS" : "FAIL"} ${result.record.url} -> ${result.status} ${result.note}`,
  );
}
console.log(`Report written to ${REPORT_PATH}`);

if (failures.length > 0) {
  console.error(`${failures.length} link check(s) failed.`);
  process.exit(1);
}
