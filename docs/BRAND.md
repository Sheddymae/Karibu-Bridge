# Karibu Bridge brand guide

Source: the founder's brand fix brief (December 2026) and the logo description.
Token values live in `src/app/globals.css` under `@theme` (Tailwind CSS 4). This
project has no `tailwind.config.js`; the theme tokens are the same.

## Palette

| Role | Name | Hex | Token | Use |
|---|---|---|---|---|
| Primary | Karibu teal | `#06817E` | `primary` | Links, icons, accents, filled call-to-action band, focus rings |
| Primary dark | Deep teal | `#04625F` | `primary-dark` | Hover states, safeguarding band, footer, text on mist |
| Primary tint | Mist teal | `#DDF1F0` | `primary-light` | Subtle panels, photo placeholders, selected chips, badges |
| Secondary | Karibu orange | `#F2960F` | `secondary` | Key action buttons only |
| Secondary hover | Deep orange | `#D98208` | `secondary-dark` | Orange button hover |
| Background | Warm white | `#FDFCF8` | `background` | Page background |
| Surface | White | `#FFFFFF` | `surface` | Cards, forms |
| Text | Deep slate | `#1F2937` | `ink` | Body and headings on light backgrounds; text on orange |
| Muted text | Grey | `#5B6472` | `ink-muted` | Secondary text |
| Border | Soft grey | `#E7E3DA` | `line` | Hairlines and card borders |
| Success | Green | `#16A34A` | `success` | Verified status and the "Official government site" chip, always with icon and label |
| Error | Red | `#DC2626` | `danger` | Form errors and the danger outline on `ScamWarning` |

There is no third brand colour. Rust, brown, forest green, cream, beige, sand,
gold and coral are removed.

### Colour rules

1. Approximate ratio: 60% warm white and white, 30% teal, 10% orange.
2. Orange is for actions, not decoration. Only primary buttons and the Donate
   button are orange. No orange headings, borders, icons, badges or gradients.
3. Orange buttons use deep slate text (`#1F2937`), never white.
4. Orange is never used for text on light backgrounds. Accent words and links use
   deep teal.
5. White text goes on teal only. Use `primary-dark` (`#04625F`) for small white
   text and at least 16px white text on `primary` (`#06817E`).
6. No gradients. No blurred colour blobs. Flat colours only.
7. Verified badges: green shield icon, the word "Verified" in ink, and the
   verification date. Sample listings show "Sample listing" in neutral grey.
8. A value is never carried by colour alone. Ticks, icons, labels and dates are
   always shown.

### Contrast checks (WCAG 2.2 AA)

Computed with the sRGB relative-luminance formula:

| Pair | Ratio | Result |
|---|---|---|
| White `#FFFFFF` on primary `#06817E` | 4.72:1 | AA for normal text; use 16px or larger |
| Ink `#1F2937` on orange `#F2960F` | 6.39:1 | AA |
| Ink `#1F2937` on orange hover `#D98208` | 5.00:1 | AA |
| Muted `#5B6472` on background `#FDFCF8` | 5.83:1 | AA |
| Muted `#5B6472` on white `#FFFFFF` | 5.98:1 | AA |
| Deep teal `#04625F` on mist `#DDF1F0` | 6.14:1 | AA |
| White on deep teal `#04625F` | 7.20:1 | AA |
| White at 90% on deep teal `#04625F` | 6.16:1 | AA |
| Ink `#1F2937` on background `#FDFCF8` | 14.30:1 | AAA |
| Danger `#DC2626` on white (form errors only) | 4.83:1 | AA |

Teal `#06817E` text on mist teal `#DDF1F0` is 4.03:1. Do not use it for small
text. Use deep teal `#04625F` on mist instead.

## Typography

Loaded with `next/font/google` in `src/app/layout.tsx`.

| Use | Font | Weight | Size |
|---|---|---|---|
| H1 | Poppins | 700 | 36px mobile → 48px tablet → 56px desktop |
| H2 | Poppins | 600 | 28px mobile → 36px desktop |
| H3 / card titles | Poppins | 600 | 22px |
| Body | Inter | 400 | 16–18px |
| Buttons and labels | Inter | 600 | 15px |
| Small print | Inter | 400 | 13–14px |

Rules:

- No serif font. Fraunces is removed.
- No italic, underlined colour or highlighted words inside headlines. Headlines
  are one colour: slate on light backgrounds, white on teal.
- Section headings stand alone. No small uppercase pill above every heading.
- Headlines follow `docs/CONTENT.md` and use plain sentences. No slogan triplets
  and no "not X, but Y" lines.
- No em dashes in UI copy. Use commas, full stops or colons.

## Layout and components

- One container: `.container-page` (max 1200px).
- Section spacing: `.section-space` (48px mobile, 80px desktop).
- Cards: white surface, 1px `#E7E3DA` border, 16px radius (`rounded-card`), tiny
  shadow only on hover of linked cards (`.card-hover`).
- Buttons:
  - Primary: orange, ink text, 12px radius, 48px minimum height (`.btn-primary`).
  - Secondary: teal outline, deep teal text (`.btn-secondary`).
  - Tertiary: deep teal text link, underline on hover (`.btn-link`). On teal use
    `.btn-link-light`.
  - Focus ring: 2px teal outline with offset (white on teal).
- Header: real logo, navigation (Volunteer, Stay, Tours, Requirements, How it
  works, About, Donate, Log in), one orange "Find a placement" button. Sticky,
  bottom hairline, no shadow blur. On smaller screens a slide-in menu keeps the same
  order and pins Apply, Donate and Find a placement at the bottom.
- Shared cards: white surface, 1px line border, 16px radius, 24px padding (or 20px
  on compact mobile cards). Generated by the `src/components/ui/` components. The
  "Official government site" chip uses the success green with a shield icon and
  text, not colour alone. Cards never show confidence they do not have: sample data
  is labelled and unverified items are hidden.
- Callouts: information uses a mist teal tint and teal left border; caution uses a
  light amber outline with slate text; scam and danger warnings use a light red
  outline with a shield icon. The scam warning uses the danger style, not teal, per
  section 5.9 of the design brief.
- Footer: deep teal, white logo, links, legal line, company placeholders.
- Icons: Lucide only, 1.5px stroke, teal.
- Motion: 150–200ms colour and transform transitions on hover only. Reduced
  motion is respected in `globals.css`.
- Photos: no fake photos. Until real, consented photos exist, use
  `PhotoPlaceholder`: flat mist panel, category icon, text "Photo coming soon".

## Logo

The mark shows two figures holding an orange heart over an orange bridge arch,
standing on teal piers above teal water. The wordmark sets "Karibu" in teal and
"Bridge" in orange in a rounded geometric sans (Poppins Bold), on warm white.

> **Important:** the founder's official logo file was not in the workspace. The
> files in `public/brand/` are a clean **vector stand-in** built from the written
> logo description. Replace them with the official artwork when supplied. See
> [DECISIONS.md](DECISIONS.md) and [PLACEHOLDERS.md](PLACEHOLDERS.md).

Files:

| File | Use |
|---|---|
| `public/brand/karibu-bridge-logo.svg` | Horizontal lockup, trimmed, transparent background. Header. |
| `public/brand/karibu-bridge-logo.png` | Raster export of the lockup (1400px wide). |
| `public/brand/karibu-bridge-logo-white.svg` / `.png` | White wordmark and white mark details with orange arch and heart. For teal backgrounds. Footer. |
| `public/brand/karibu-bridge-mark.svg` / `.png` | Square mark on warm-white rounded tile. Avatar, social profile. |
| `src/app/icon.svg` | Favicon (generated from the mark). |
| `src/app/apple-icon.png` | Apple touch icon, 180×180. |
| `src/app/opengraph-image.png` | Open Graph and social card, 1200×630, logo plus tagline on warm white. |

Rules:

- Use the supplied file. Do not redraw, recolour, stretch or rebuild the logo in
  CSS. Do not trace a low-resolution PNG. Ask for an SVG instead.
- Keep the lockup's proportions. Set either height or width, not both.
- Clear space: keep at least the height of the heart around the lockup.
- Minimum sizes: header logo 40px high; do not go below 28px for the full lockup
  or 24px for the mark.
- Use the colour lockup on warm white or white. Use the white version on deep
  teal or Karibu teal.
- Do not put the logo on orange, on busy photos, or inside another coloured box.
- Do not use orange for UI text. The orange "Bridge" in the logo is artwork only.
- Alt text is "Karibu Bridge". When the logo sits next to visible text that
  already names the brand, mark the image decorative only if the text is real
  content (current header/footer use the logo alone, so alt text carries the
  name).

### Do and don't

| Do | Don't |
|---|---|
| Use the logo file from `public/brand/` at its natural ratio | Rebuild the mark with CSS circles or gradients |
| Use the white lockup on `#04625F` | Place the teal wordmark on a dark or busy background |
| Keep the logo on warm white or teal | Recolour the heart, arch or wordmark |
| Show "Verified" only with verified data and a date | Show "Host verified" on sample listings |
| Use orange for the primary action only | Use orange for headings, links, icons, borders or chips |
| Use flat mist panels with "Photo coming soon" | Use fake landscape drawings or stock photos without consent |
| Label sample listings "Sample listing" | Invent reviews, counts, partners, fees or reply times |
