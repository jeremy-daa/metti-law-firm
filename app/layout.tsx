import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ScrollRevealProvider } from "@/components/ScrollReveal";
import { BackToTop } from "@/components/BackToTop";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CookieConsent } from "@/components/CookieConsent";
import { legalServiceSchema, localBusinessSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/data/site";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0b0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  applicationName: site.name,
  title: {
    default: "Metti Law Firm | Full-Service Law Firm in Addis Ababa, Ethiopia",
    template: "%s | Metti Law Firm — Ethiopia",
  },
  description: site.description,
  keywords: [
    "Metti Law Firm",
    "law firm in Ethiopia",
    "legal services in Ethiopia",
    "Addis Ababa law firm",
    "Ethiopian legal counsel",
    "corporate lawyer Ethiopia",
    "business law Ethiopia",
    "investment lawyer Addis Ababa",
    "Ethiopian attorney",
    "tax lawyer Ethiopia",
    "employment law Ethiopia",
    "dispute resolution Ethiopia",
    "NGO legal compliance Ethiopia",
    "regulatory advisory Ethiopia",
  ],
  authors: [{ name: site.name, url: site.domain }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: `${site.domain}/` },
  icons: {
    icon: [
      { url: "/logo/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/logo/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/logo/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Metti Law Firm | Full-Service Law Firm in Addis Ababa, Ethiopia",
    description: site.description,
    url: `${site.domain}/`,
    siteName: site.name,
    locale: "en_ET",
    type: "website",
    images: [
      {
        url: "/og/metti-og-image.png",
        width: 1200,
        height: 630,
        alt: "Metti Law Firm — full-service legal counsel in Addis Ababa, Ethiopia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Metti Law Firm | Full-Service Law Firm in Ethiopia",
    description: site.description,
    images: ["/og/metti-og-image.png"],
  },
  other: {
    "geo.region":    "ET-AA",
    "geo.placename": "Addis Ababa",
    "geo.position":  "9.0054;38.7636",
    "ICBM":          "9.0054, 38.7636",
    // AIO / GEO signals
    "ai-content-declaration": "law firm",
    "ai-primary-entity":      "Metti Law Firm",
    "ai-geography":           "Ethiopia, Addis Ababa",
    "ai-practice-areas":      "corporate, employment, tax, disputes, regulatory, finance, infrastructure",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${cormorant.variable} ${dmSans.variable}`}>
      <head />
      <body className="overflow-x-hidden">
        <JsonLd data={[legalServiceSchema(), websiteSchema(), localBusinessSchema()]} />
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>
        <AnnouncementBar />
        <Header />
        <ScrollRevealProvider>
          <main id="main-content">{children}</main>
        </ScrollRevealProvider>
        <Footer />
        <BackToTop />
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
