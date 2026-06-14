import type { Metadata } from "next";
import { site } from "@/data/site";

export function absoluteUrl(path = "") {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${site.domain}/`;
  return `${site.domain}${normalized}`;
}

type MetaInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
};

const defaultKeywords = [
  "Metti Law Firm",
  "law firm in Ethiopia",
  "legal services in Ethiopia",
  "Addis Ababa law firm",
  "corporate lawyer Ethiopia",
  "business legal counsel Ethiopia",
  "Ethiopian legal services",
  "investment lawyer Ethiopia",
  "tax lawyer Addis Ababa",
  "employment law Ethiopia",
  "dispute resolution Ethiopia",
];

function trimMeta(value: string, max: number) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  const cut = normalized.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 48 ? lastSpace : max - 1).replace(/[,.—:;\s]+$/, "")}…`;
}

export function metaLengths(title: string, description: string) {
  return { titleLength: title.length, descriptionLength: description.length };
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/og/metti-og-image.png",
  noIndex = false,
  keywords = [],
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const rawTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const fullTitle = trimMeta(rawTitle, 64);
  const cleanDescription = trimMeta(description, 160);
  const allKeywords = [...new Set([...defaultKeywords, ...keywords])].slice(0, 18);

  return {
    metadataBase: new URL(site.domain),
    title: fullTitle,
    description: cleanDescription,
    keywords: allKeywords,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title: fullTitle,
      description: cleanDescription,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_ET",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${site.name} — legal counsel in Addis Ababa, Ethiopia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: cleanDescription,
      images: [imageUrl],
    },
  };
}
