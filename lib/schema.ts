import { site, services, faqs, team } from "@/data/site";
import { absoluteUrl } from "@/lib/metadata";

export function legalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${site.domain}/#legalservice`,
    name: site.name,
    legalName: site.legalName,
    alternateName: [site.shortName, "Metti Tadele Law Firm"],
    url: site.domain,
    email: site.email,
    telephone: site.phoneRaw,
    image: `${site.domain}/og/metti-og-image.png`,
    logo: `${site.domain}/logo/metti-logo-transparent-1024.png`,
    description: site.description,
    slogan: "Clear, practical legal guidance in Ethiopia.",
    foundingDate: "2013",
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 6, maxValue: 10 },
    knowsLanguage: ["en", "am"],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      postOfficeBoxNumber: site.address.poBox,
      addressLocality: site.address.city,
      addressCountry: "ET",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 9.0054,
      longitude: 38.7636,
    },
    areaServed: { "@type": "Country", name: "Ethiopia", sameAs: "https://en.wikipedia.org/wiki/Ethiopia" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneRaw,
      email: site.email,
      contactType: "client inquiries",
      areaServed: "ET",
      availableLanguage: ["English", "Amharic"],
    },
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Legal services offered by Metti Law Firm",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          serviceType: service.category,
          provider: { "@id": `${site.domain}/#legalservice` },
          areaServed: { "@type": "Country", name: "Ethiopia" },
        },
      })),
    },
    member: team.filter((m) => m.role.includes("Partner") || m.role.includes("Lawyer") || m.role.includes("Associate")).map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      worksFor: { "@id": `${site.domain}/#legalservice` },
      description: m.bio[0],
    })),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.domain}/#localbusiness`,
    name: site.name,
    image: `${site.domain}/logo/metti-logo-transparent-1024.png`,
    url: site.domain,
    telephone: site.phoneRaw,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      postOfficeBoxNumber: site.address.poBox,
      addressLocality: site.address.city,
      addressCountry: "ET",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 9.0054,
      longitude: 38.7636,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:30",
      },
    ],
    priceRange: "$$",
    sameAs: [],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.domain}/#website`,
    url: site.domain,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${site.domain}/#legalservice` },
    inLanguage: "en",
    potentialAction: {
      "@type": "SearchAction",
      target: `${site.domain}/resources/insights?query={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function webPageSchema({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": `${site.domain}/#website` },
    about: { "@id": `${site.domain}/#legalservice` },
    inLanguage: "en",
  };
}

export function serviceListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Legal services provided by Metti Law Firm",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        serviceType: service.category,
        provider: { "@id": `${site.domain}/#legalservice` },
        areaServed: { "@type": "Country", name: "Ethiopia" },
      },
    })),
  };
}

export function itemListSchema({
  name,
  path,
  items,
}: {
  name: string;
  path: string;
  items: { title?: string; name?: string; summary: string; url?: string; website?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title ?? item.name,
      description: item.summary,
      url: item.url ? absoluteUrl(item.url) : item.website ?? absoluteUrl(path),
    })),
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function articleSchema(article: {
  title: string;
  slug: string;
  summary: string;
  date: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: site.name, url: site.domain },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.domain,
      logo: { "@type": "ImageObject", url: `${site.domain}/logo/metti-logo-transparent-1024.png` },
    },
    image: `${site.domain}/og/metti-og-image.png`,
    mainEntityOfPage: absoluteUrl(`/resources/insights/${article.slug}`),
    articleSection: article.category,
    inLanguage: "en",
  };
}

export function subscribeActionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SubscribeAction",
    name: "Subscribe to Metti Law Firm legal updates",
    target: absoluteUrl("/resources/newsletter"),
    agent: { "@id": `${site.domain}/#legalservice` },
  };
}

export function attorneyListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Legal team at Metti Law Firm",
    itemListElement: team.map((member, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: member.name,
        jobTitle: member.role,
        description: member.bio[0],
        worksFor: {
          "@type": "LegalService",
          name: site.name,
          url: site.domain,
        },
        knowsLanguage: ["en", "am"],
      },
    })),
  };
}

export function servicePageSchema(service: {
  title: string;
  tagline: string;
  category: string;
  summary: string;
}, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: service.title,
    serviceType: service.category,
    description: service.summary,
    provider: { "@id": `${site.domain}/#legalservice` },
    areaServed: { "@type": "Country", name: "Ethiopia" },
    url: absoluteUrl(path),
    audience: {
      "@type": "Audience",
      audienceType: "Businesses, investors, institutions, NGOs, organizations, and individuals seeking legal support in Ethiopia",
    },
  };
}
