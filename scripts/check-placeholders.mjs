/**
 * Placeholder guard.
 *
 * In a production build (NEXT_PUBLIC_PREVIEW_BANNER not "true"), every public
 * config value that still looks like a [BRACKET] placeholder fails the build.
 * In staging (NEXT_PUBLIC_PREVIEW_BANNER=true) the build passes and the slim
 * "Preview: some details are placeholders." banner is shown instead.
 */

const staging = process.env.NEXT_PUBLIC_PREVIEW_BANNER === "true";

const vars = [
  "NEXT_PUBLIC_CONTACT_EMAIL",
  "NEXT_PUBLIC_OFFICE_LOCATION",
  "NEXT_PUBLIC_LEGAL_NAME",
  "NEXT_PUBLIC_COMPANY_NUMBER",
  "NEXT_PUBLIC_APPLICATION_FEE_USD",
  "NEXT_PUBLIC_APPLICATION_FEE_KES",
  "NEXT_PUBLIC_WHATSAPP_NUMBER",
  "NEXT_PUBLIC_RESPONSE_TIME",
];

const missing = vars.filter((name) => {
  const value = (process.env[name] || "").trim();
  return value.length === 0 || value.startsWith("[");
});

if (missing.length === 0) {
  console.log("Placeholder check passed: all public config values are set.");
  process.exit(0);
}

if (staging) {
  console.warn(
    "Placeholder check (staging): placeholders remain for " +
      missing.join(", ") +
      ". The preview banner will be shown.",
  );
  process.exit(0);
}

console.error("Placeholder check failed: bracket placeholders remain.");
for (const name of missing) {
  console.error("  - " + name);
}
console.error(
  "Set these in the deployment environment, or build with NEXT_PUBLIC_PREVIEW_BANNER=true for staging.",
);
process.exit(1);
