import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  govReview,
  guidanceDisclaimer,
} from "../src/content/government-services.ts";
import {
  checklistItems,
  packingList,
  requirementCategories,
} from "../src/content/requirements.ts";

/**
 * Builds the printable PDF downloads from the same data as the web pages.
 * Run with `npm run build:downloads`. No third-party dependency is used.
 */

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 48;
const CONTENT_W = PAGE_W - MARGIN * 2;
const BOTTOM = 58;
const TOP = PAGE_H - MARGIN;

function toAscii(value: string) {
  return value
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7e]/g, "");
}

function pdfEscape(value: string) {
  return toAscii(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text: string, maxWidth: number, size: number, bold = false) {
  const charWidth = size * (bold ? 0.54 : 0.5);
  const maxChars = Math.max(8, Math.floor(maxWidth / charWidth));
  const words = toAscii(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (word.length > maxChars) {
      if (line) {
        lines.push(line);
        line = "";
      }
      for (let i = 0; i < word.length; i += maxChars) {
        lines.push(word.slice(i, i + maxChars));
      }
      continue;
    }
    if (!line) line = word;
    else if (`${line} ${word}`.length <= maxChars) line = `${line} ${word}`;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.length > 0 ? lines : [""];
}

class PdfDoc {
  pages: string[][] = [];
  current: string[] = [];
  y = TOP;

  title: string;

  constructor(title: string) {
    this.title = title;
  }

  private raw(op: string) {
    this.current.push(op);
  }

  newPage() {
    if (this.current.length > 0) this.pages.push(this.current);
    this.current = [];
    this.y = TOP;
  }

  ensure(height: number) {
    if (this.y - height < BOTTOM) this.newPage();
  }

  text(
    value: string,
    options: {
      size?: number;
      bold?: boolean;
      x?: number;
      width?: number;
      gray?: number;
      gapAfter?: number;
    } = {},
  ) {
    const size = options.size ?? 10.5;
    const bold = options.bold ?? false;
    const x = options.x ?? MARGIN;
    const width = options.width ?? CONTENT_W;
    const lineHeight = size * 1.38;
    const lines = wrapText(value, width, size, bold);
    for (const line of lines) {
      this.ensure(lineHeight);
      this.y -= lineHeight;
      const gray = options.gray ?? 0;
      this.raw(
        `BT /${bold ? "F2" : "F1"} ${size} Tf ${gray} g 1 0 0 1 ${x.toFixed(2)} ${(this.y + size * 0.25).toFixed(2)} Tm (${pdfEscape(line)}) Tj ET`,
      );
    }
    if (options.gapAfter) this.y -= options.gapAfter;
  }

  gap(height: number) {
    this.y -= height;
    if (this.y < BOTTOM) this.newPage();
  }

  checkbox(label: string, note?: string, optional = false) {
    this.ensure(20);
    this.y -= 15;
    this.raw(
      `BT /F1 10.5 Tf 0 g 1 0 0 1 ${MARGIN} ${this.y.toFixed(2)} Tm ([  ]) Tj ET`,
    );
    const lines = wrapText(label, CONTENT_W - 24, 10.5);
    for (const line of lines) {
      this.ensure(15);
      this.y -= 15;
      this.raw(
        `BT /F1 10.5 Tf 0 g 1 0 0 1 ${(MARGIN + 24).toFixed(2)} ${this.y.toFixed(2)} Tm (${pdfEscape(line)}) Tj ET`,
      );
    }
    const extra = [note, optional ? "If it applies to you." : ""]
      .filter(Boolean)
      .join(" ");
    if (extra) {
      for (const line of wrapText(extra, CONTENT_W - 24, 9)) {
        this.y -= 13;
        this.raw(
          `BT /F1 9 Tf 0.35 g 1 0 0 1 ${(MARGIN + 24).toFixed(2)} ${this.y.toFixed(2)} Tm (${pdfEscape(line)}) Tj ET`,
        );
      }
    }
    this.y -= 5;
  }

  hLine(y: number, x1 = MARGIN, x2 = PAGE_W - MARGIN) {
    this.raw(`0.65 G 0.5 w ${x1.toFixed(2)} ${y.toFixed(2)} m ${x2.toFixed(2)} ${y.toFixed(2)} l S`);
  }

  vLine(x: number, y1: number, y2: number) {
    this.raw(`0.65 G 0.5 w ${x.toFixed(2)} ${y1.toFixed(2)} m ${x.toFixed(2)} ${y2.toFixed(2)} l S`);
  }

  rect(x: number, y: number, w: number, h: number) {
    this.raw(`0 G 0.75 w ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re S`);
  }

  footer() {
    this.pages.push(this.current);
    const total = this.pages.length;
    this.pages = this.pages.map((ops, index) => {
      const footerY = 28;
      return [
        ...ops,
        `0.35 G 0.5 w ${MARGIN} ${footerY + 10} m ${PAGE_W - MARGIN} ${footerY + 10} l S`,
        `BT /F1 8 Tf 0.35 g 1 0 0 1 ${MARGIN} ${footerY} Tm (${pdfEscape(`Karibu Bridge | ${this.title} | Last reviewed: ${govReview.lastReviewed} | Guidance, not legal advice. | Page ${index + 1} of ${total}`)}) Tj ET`,
      ];
    });
  }

  toBuffer() {
    const pageCount = this.pages.length;
    const pageIds = Array.from({ length: pageCount }, (_, i) => 5 + i * 2);
    const contentIds = Array.from({ length: pageCount }, (_, i) => 6 + i * 2);
    const objects: string[] = [];
    objects.push("<< /Type /Catalog /Pages 2 0 R >>");
    objects.push(
      `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageCount} >>`,
    );
    objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    this.pages.forEach((ops, index) => {
      const content = ops.join("\n");
      objects.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentIds[index]} 0 R >>`,
      );
      objects.push(
        `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`,
      );
    });

    let pdf = "%PDF-1.4\n";
    const offsets: number[] = [];
    objects.forEach((body, index) => {
      offsets.push(Buffer.byteLength(pdf, "latin1"));
      pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
    });
    const xrefOffset = Buffer.byteLength(pdf, "latin1");
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (const offset of offsets) {
      pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
    return Buffer.from(pdf, "latin1");
  }
}

function intro(doc: PdfDoc, title: string, subtitle: string) {
  doc.text("KARIBU BRIDGE", { size: 10, bold: true, gray: 0.3 });
  doc.text(title, { size: 20, bold: true, gapAfter: 6 });
  doc.text(subtitle, { size: 10.5, gray: 0.3, gapAfter: 6 });
  doc.text(`${guidanceDisclaimer} Last reviewed: ${govReview.lastReviewed}.`, {
    size: 9,
    gray: 0.35,
    gapAfter: 12,
  });
}

function buildPreDepartureChecklist() {
  const doc = new PdfDoc("Pre-departure checklist");
  intro(
    doc,
    "Pre-departure checklist",
    "Every volunteer type, with boxes to tick before you fly. Pick your pathway and keep a printed copy with your travel documents.",
  );

  requirementCategories.forEach((category, categoryIndex) => {
    if (categoryIndex > 0) doc.gap(8);
    doc.ensure(80);
    doc.text(category.headline, { size: 14, bold: true, gapAfter: 3 });
    doc.text(category.intro, { size: 9.5, gray: 0.3, gapAfter: 5 });
    if (category.unverifiedNote) {
      doc.text(`Not confirmed yet: ${category.unverifiedNote}`, {
        size: 9,
        gray: 0.35,
        gapAfter: 4,
      });
    }
    category.sections.forEach((section) => {
      doc.ensure(36);
      doc.text(section.title, { size: 11, bold: true, gapAfter: 2 });
      section.items.forEach((item) => {
        doc.checkbox(item.label, item.note, !item.required);
      });
    });
    const items = checklistItems(category);
    doc.text(
      `Items in this checklist: ${items.length}. Some items are only needed if they apply to you. Confirm every item against the official page for your pathway.`,
      { size: 8.5, gray: 0.35 },
    );
  });

  doc.footer();
  return doc.toBuffer();
}

function buildPackingList() {
  const doc = new PdfDoc("Packing list");
  intro(
    doc,
    "Packing list",
    "A simple packing list for schools, community projects and free time. Check your host's advice before you pack.",
  );
  packingList.forEach((item) => doc.checkbox(item));
  doc.gap(8);
  doc.text(
    "Keep passports, approvals, insurance and prescriptions in your hand luggage. Do not pack medicines in checked bags.",
    { size: 9.5, gray: 0.35 },
  );
  doc.footer();
  return doc.toBuffer();
}

function buildDocumentTracker() {
  const doc = new PdfDoc("Document tracker");
  intro(
    doc,
    "Document tracker",
    "Print this table and write in your notes. Keep one copy at home and one with you. Tick a box when you have a copy and when you have shared it with your host.",
  );

  const rows = [
    "Valid passport",
    "eTA approval",
    "Host acceptance or invitation letter",
    "Proof of accommodation",
    "Travel and medical insurance",
    "Police clearance certificate",
    "Criminal record certificate",
    "Vaccination records",
    "Passport photos",
    "Emergency contact details",
  ];
  const columns = [MARGIN, 235, 310, 385, PAGE_W - MARGIN];
  const rowHeight = 26;

  const drawHeader = () => {
    doc.ensure(rowHeight * 2 + 20);
    const top = doc.y;
    doc.hLine(top);
    doc.text("Document", { size: 9.5, bold: true, x: columns[0] + 5, width: columns[1] - columns[0] - 8 });
    doc.vLine(columns[1], top, top - rowHeight);
    doc.vLine(columns[2], top, top - rowHeight);
    doc.vLine(columns[3], top, top - rowHeight);
    doc.vLine(columns[4], top, top - rowHeight);
    // Header labels are drawn with the text helper after fixing the row baseline.
    const baseline = top - 17;
    doc.current.push(
      `BT /F2 9 Tf 0 g 1 0 0 1 ${columns[1] + 22} ${baseline} Tm (Copy) Tj ET`,
      `BT /F2 9 Tf 0 g 1 0 0 1 ${columns[2] + 12} ${baseline} Tm (Shared) Tj ET`,
      `BT /F2 9 Tf 0 g 1 0 0 1 ${columns[3] + 5} ${baseline} Tm (Notes) Tj ET`,
    );
    doc.y = top - rowHeight;
    doc.hLine(doc.y);
  };

  drawHeader();
  for (const row of rows) {
    if (doc.y - rowHeight < BOTTOM + 10) {
      doc.newPage();
      drawHeader();
    }
    const top = doc.y;
    const bottom = top - rowHeight;
    doc.current.push(
      `BT /F1 9 Tf 0 g 1 0 0 1 ${columns[0] + 5} ${(top - 17).toFixed(2)} Tm (${pdfEscape(row)}) Tj ET`,
    );
    doc.rect(columns[1] + 32, top - 18, 10, 10);
    doc.rect(columns[2] + 12, top - 18, 10, 10);
    doc.vLine(columns[1], top, bottom);
    doc.vLine(columns[2], top, bottom);
    doc.vLine(columns[3], top, bottom);
    doc.vLine(columns[4], top, bottom);
    doc.y = bottom;
    doc.hLine(bottom);
  }
  doc.vLine(columns[0], doc.y, doc.y);
  doc.gap(12);
  doc.text(
    "This tracker is a planning aid, not a legal record. Confirm the current document list on the official government page for your pathway.",
    { size: 9, gray: 0.35 },
  );
  doc.footer();
  return doc.toBuffer();
}

const outDir = join(process.cwd(), "public", "downloads");
mkdirSync(outDir, { recursive: true });

const files: Array<[string, Buffer]> = [
  ["pre-departure-checklist.pdf", buildPreDepartureChecklist()],
  ["packing-list.pdf", buildPackingList()],
  ["document-tracker.pdf", buildDocumentTracker()],
];

for (const [name, buffer] of files) {
  writeFileSync(join(outDir, name), buffer);
  console.log(`Wrote public/downloads/${name} (${buffer.length} bytes)`);
}
