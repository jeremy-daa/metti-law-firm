import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { insights } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Legal Insights — Ethiopian Business Law Articles",
  description:
    "Read legal insights from Metti Law Firm on Ethiopian business law, corporate matters, investment, employment, tax, customs, dispute resolution, regulatory updates, and sector-specific legal issues.",
  path: "/resources/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            name: "Legal Insights in Ethiopia",
            description:
              "Legal insights from Metti Law Firm on Ethiopian business law, investment, employment, tax, customs, dispute resolution, and regulatory topics.",
            path: "/resources/insights",
          }),
          itemListSchema({
            name: "Metti Law Firm legal insights",
            path: "/resources/insights",
            items: insights.map((a) => ({
              title: a.title,
              summary: a.summary,
              url: `/resources/insights/${a.slug}`,
            })),
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Resources", href: "/resources" },
            { name: "Insights", href: "/resources/insights" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Insights"
        title="Legal insights explained clearly."
        intro="Metti Law Firm publishes legal insights to help businesses, investors, NGOs, institutions, and organizations understand important legal and regulatory issues in Ethiopia."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources" },
          { name: "Insights", href: "/resources/insights" },
        ]}
      />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Articles"
            title="Featured legal insight starters."
            intro="These starter articles are structured for future expansion, author attribution, and legal review before final publishing."
          />
          <div className="stagger-children mt-10 grid gap-6 lg:grid-cols-3">
            {insights.map((article) => (
              <article
                key={article.slug}
                className="card-lift rounded-[2rem] border border-ink/8 bg-white p-7"
              >
                <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  <span>{article.category}</span>
                  <span>· {article.readingTime}</span>
                </div>
                <h2 className="mt-4 font-serif text-xl font-semibold text-ink lg:text-2xl">
                  {article.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-graphite/75">{article.summary}</p>
                <Link
                  href={`/resources/insights/${article.slug}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brass transition hover:text-ink"
                >
                  Read article
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
