import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

/**
 * Brand guard. Fails the build if src/ contains an off-palette hex colour,
 * a serif font, a gradient utility, old palette tokens, old preview labels,
 * invented prices or old contact details.
 */

const srcDir = join(process.cwd(), "src");

const allowedHex = new Set([
  "#06817e",
  "#04625f",
  "#ddf1f0",
  "#f2960f",
  "#d98208",
  "#fdfcf8",
  "#ffffff",
  "#1f2937",
  "#5b6472",
  "#e7e3da",
  "#16a34a",
  "#dc2626",
]);

const textExtensions = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".css",
  ".svg",
  ".json",
  ".md",
  ".txt",
]);

const forbidden = [
  { label: "serif font", pattern: /Fraunces|font-display|font-serif|ui-serif|Georgia/ },
  { label: "gradient", pattern: /gradient|bg-linear|bg-radial|bg-conic/i },
  {
    label: "old palette token",
    pattern:
      /\b(?:bg|text|border|from|via|to|ring|outline|fill|stroke|decoration|accent)-(?:clay|forest|sand|gold|cream)\b|\b(?:clay|forest|sand|gold|cream)-\d{2,3}\b|--color-(?:clay|forest|sand|gold|cream)/,
  },
  { label: "old preview label", pattern: /Pre-MVP|\bPhase \d\b/i },
  { label: "verified claim on sample data", pattern: /Host verified/ },
  { label: "invented contact email", pattern: /hello@karibubridge\.org/i },
  { label: "invented price", pattern: /(?:US\$|KES\s?)\d/ },
  { label: "invented percentage", pattern: /\b100% of\b/i },
];

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stats = statSync(full);
    if (stats.isDirectory()) {
      files.push(...walk(full));
    } else if (textExtensions.has(extname(entry))) {
      files.push(full);
    }
  }
  return files;
}

const errors = [];

for (const file of walk(srcDir)) {
  const rel = relative(process.cwd(), file);
  const text = readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/);

  lines.forEach((line, index) => {
    const where = `${rel}:${index + 1}`;

    for (const match of line.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      const hex = match[0].toLowerCase();
      if (!allowedHex.has(hex)) {
        errors.push(`${where} off-palette hex ${match[0]}`);
      }
    }

    for (const rule of forbidden) {
      if (rule.pattern.test(line)) {
        errors.push(`${where} ${rule.label}: ${line.trim().slice(0, 120)}`);
      }
    }
  });
}

if (errors.length > 0) {
  console.error("Brand check failed:");
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log("Brand check passed: palette, fonts and copy markers are clean.");
