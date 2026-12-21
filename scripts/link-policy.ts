import {
  governmentServices,
  laws,
  type GovService,
  type LawSource,
} from "../src/content/government-services.ts";

/** Government links must use https on a .go.ke domain, or Kenya Law. */
export function isAllowedGovernmentUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  const host = url.hostname.toLowerCase();
  if (host === "new.kenyalaw.org") return true;
  return host === "go.ke" || host.endsWith(".go.ke");
}

export function officialDomain(raw: string): string {
  try {
    return new URL(raw).hostname.replace(/^www\./, "");
  } catch {
    return "invalid URL";
  }
}

export function daysSince(isoDate: string, now = new Date()): number {
  const then = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(then.getTime())) return Number.POSITIVE_INFINITY;
  const ms = now.getTime() - then.getTime();
  return Math.floor(ms / 86_400_000);
}

export type OfficialLinkRecord = {
  kind: "government service" | "law";
  id: string;
  title: string;
  agency: string;
  url: string;
  lastChecked: string;
  checkedBy: string;
};

export function collectOfficialLinks(
  services: GovService[] = governmentServices,
  lawSources: LawSource[] = laws,
): OfficialLinkRecord[] {
  const records: OfficialLinkRecord[] = [];
  const seen = new Set<string>();

  for (const service of services) {
    if (service.needsVerification) continue;
    if (seen.has(service.officialUrl)) continue;
    seen.add(service.officialUrl);
    records.push({
      kind: "government service",
      id: service.id,
      title: service.title,
      agency: service.agency,
      url: service.officialUrl,
      lastChecked: service.lastChecked,
      checkedBy: service.checkedBy,
    });
  }

  for (const law of lawSources) {
    if (law.needsVerification) continue;
    for (const link of law.links) {
      if (seen.has(link.url)) continue;
      seen.add(link.url);
      records.push({
        kind: "law",
        id: law.id,
        title: law.title,
        agency: "Kenya Law",
        url: link.url,
        lastChecked: law.lastChecked,
        checkedBy: law.checkedBy,
      });
    }
  }

  return records;
}
