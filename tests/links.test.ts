import test from "node:test";
import assert from "node:assert/strict";
import {
  governmentServices,
  laws,
  govReview,
  publicGovernmentServices,
  publicLaws,
} from "../src/content/government-services.ts";
import {
  collectOfficialLinks,
  daysSince,
  isAllowedGovernmentUrl,
} from "../scripts/link-policy.ts";

test("allowlist accepts .go.ke and Kenya Law only over https", () => {
  assert.equal(isAllowedGovernmentUrl("https://etakenya.go.ke/"), true);
  assert.equal(isAllowedGovernmentUrl("https://fns.immigration.go.ke/"), true);
  assert.equal(isAllowedGovernmentUrl("https://www.nccs.go.ke"), true);
  assert.equal(
    isAllowedGovernmentUrl(
      "https://new.kenyalaw.org/akn/ke/act/2022/29/eng@2022-12-31",
    ),
    true,
  );

  assert.equal(isAllowedGovernmentUrl("http://etakenya.go.ke/"), false);
  assert.equal(isAllowedGovernmentUrl("https://etakenya.go.ke.evil.example/"), false);
  assert.equal(isAllowedGovernmentUrl("https://evil-go.ke.example/"), false);
  assert.equal(isAllowedGovernmentUrl("https://new.kenyalaw.org.evil.example/"), false);
  assert.equal(isAllowedGovernmentUrl("https://example.com/"), false);
  assert.equal(isAllowedGovernmentUrl("https://etakenya.go.ke@evil.example/"), false);
  assert.equal(isAllowedGovernmentUrl("javascript:alert(1)"), false);
  assert.equal(isAllowedGovernmentUrl("not a url"), false);
});

test("every public government link uses an allowed domain", () => {
  const records = collectOfficialLinks();
  assert.ok(records.length >= 15, "expected all public sources");
  const bad = records.filter((record) => !isAllowedGovernmentUrl(record.url));
  assert.deepEqual(bad, []);
});

test("every service has the required trust fields", () => {
  assert.match(govReview.lastReviewed, /^\d{4}-\d{2}-\d{2}$/);
  for (const service of governmentServices) {
    assert.ok(service.id, "id");
    assert.ok(service.title, `${service.id}: title`);
    assert.ok(service.agency, `${service.id}: agency`);
    assert.ok(service.whoNeedsIt, `${service.id}: whoNeedsIt`);
    assert.ok(service.whatItIsFor, `${service.id}: whatItIsFor`);
    assert.ok(service.beforeYouApply.length >= 2, `${service.id}: bullets`);
    assert.ok(service.goodToKnow, `${service.id}: goodToKnow`);
    assert.match(service.lastChecked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(service.checkedBy, `${service.id}: checkedBy`);
    assert.ok(isAllowedGovernmentUrl(service.officialUrl), service.officialUrl);
  }
});

test("unverified items stay out of public lists", () => {
  assert.equal(
    publicGovernmentServices.every((service) => !service.needsVerification),
    true,
  );
  assert.equal(publicLaws.every((law) => !law.needsVerification), true);
  assert.equal(
    publicGovernmentServices.some((service) => service.id === "eta"),
    true,
  );
  assert.equal(
    publicLaws.some((law) => law.id === "children-act-2022"),
    true,
  );
});

test("every law has a plain-language line and at least one Kenya Law link", () => {
  for (const law of laws) {
    assert.ok(law.whatItMeans.length > 20, `${law.id}: whatItMeans`);
    assert.ok(law.links.length > 0, `${law.id}: links`);
    for (const link of law.links) {
      assert.ok(isAllowedGovernmentUrl(link.url), link.url);
      assert.match(link.url, /^https:\/\/new\.kenyalaw\.org\//);
    }
    assert.match(law.lastChecked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(law.checkedBy, `${law.id}: checkedBy`);
  }
});

test("no review date is older than 90 days", () => {
  const now = new Date("2026-12-20T00:00:00Z");
  for (const record of collectOfficialLinks()) {
    assert.ok(
      daysSince(record.lastChecked, now) <= 90,
      `${record.url} is stale: ${record.lastChecked}`,
    );
  }
});

test("volunteer guidance does not name a pass as required for volunteers", () => {
  const content = JSON.stringify({ governmentServices, laws });
  assert.equal(/special pass/i.test(content), false);
});
