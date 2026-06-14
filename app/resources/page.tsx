import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Legal Resources in Ethiopia — Insights, Laws, Institutions",
  description:
    "Explore legal resources from Metti Law Firm including legal insights, Ethiopian laws and policies, institutions directory, and legal updates for businesses, investors, NGOs, and organizations in Ethiopia.",
  path: "/resources",
});

const cards = [
  {
    title: "Insights",
    href: "/resources/insights",
    text: "Practical legal articles, commentary, and client-centered explanations on Ethiopian legal and regulatory issues.",
    icon: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25",
  },
  {
    title: "Laws & Policies",
    href: "/resources/laws-and-policies",
    text: "Selected Ethiopian legal references with summaries, source links, categories, and last-reviewed notes.",
    icon: "M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z",
  },
  {
    title: "Institutions Directory",
    href: "/resources/institutions",
    text: "A curated orientation to key Ethiopian courts, regulators, tax authorities, sector bodies, and public institutions.",
    icon: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21",
  },
  {
    title: "Legal Updates Newsletter",
    href: "/resources/newsletter",
    text: "Subscribe for selected legal and regulatory updates explained clearly for businesses and organizations.",
    icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            name: "Legal Resources in Ethiopia",
            description: "Legal resources from Metti Law Firm including insights, laws and policies, institution references, and legal updates.",
            path: "/resources",
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Resources", href: "/resources" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Resources"
        title="Legal resources for Ethiopia's business and regulatory environment."
        intro="This section brings together practical insights, selected laws and policies, institutional references, and legal updates relevant to doing business, investing, operating, and managing legal risk in Ethiopia."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources" },
        ]}
      />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Knowledge Hub"
            title="Explore the Resources section."
            intro="These resources support general legal awareness only. They are not a substitute for legal advice on a specific matter."
          />
          <div className="stagger-children mt-10 grid gap-6 md:grid-cols-2">
            {cards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="card-lift group rounded-[2.5rem] border border-ink/8 bg-white p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brass/10 transition group-hover:bg-brass">
                  <svg className="h-6 w-6 text-brass transition group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
                  </svg>
                </div>
                <h2 className="mt-5 font-serif text-3xl font-semibold text-ink">{card.title}</h2>
                <p className="mt-4 leading-8 text-graphite/75">{card.text}</p>
                <span className="mt-6 inline-flex items-center gap-1 font-semibold text-brass transition group-hover:text-ink">
                  Open section
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA
        title="Need Matter-Specific Legal Guidance?"
        text="Use the Resources section for general orientation, and contact the firm when you need advice based on your facts and documents."
      />
    </>
  );
}
