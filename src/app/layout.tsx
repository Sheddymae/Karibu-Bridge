import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  ),
  title: {
    default: "Karibu Bridge | Volunteer in Kenya. Travel with purpose.",
    template: "%s | Karibu Bridge",
  },
  description: site.description,
  openGraph: {
    title: "Karibu Bridge | Volunteer in Kenya. Travel with purpose.",
    description: site.description,
    siteName: "Karibu Bridge",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Karibu Bridge logo with the tagline Volunteer. Stay. Explore.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karibu Bridge | Volunteer in Kenya. Travel with purpose.",
    description: site.description,
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const donateHref = process.env.NEXT_PUBLIC_DONATE_URL?.trim() || "/donate";
  // The preview notice is shown in development or when explicitly enabled for
  // a staging build. Production builds hide it.
  const showPreviewBanner =
    process.env.NEXT_PUBLIC_PREVIEW_BANNER === "true" ||
    process.env.NODE_ENV !== "production";

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col bg-background font-body text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-surface focus:px-4 focus:py-2 focus:text-[15px] focus:font-semibold focus:text-ink focus:outline-2 focus:outline-primary"
        >
          Skip to content
        </a>
        {showPreviewBanner ? (
          <aside
            aria-label="Preview notice"
            className="no-print border-b border-primary/20 bg-primary-light px-4 py-2 text-center text-[13px] leading-relaxed text-primary-dark"
          >
            Preview: some details are placeholders.
          </aside>
        ) : null}
        <SiteHeader donateHref={donateHref} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter donateHref={donateHref} />
      </body>
    </html>
  );
}
