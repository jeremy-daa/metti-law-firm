import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { insights, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.summary,
    path: `/resources/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd
        data={[
          articleSchema(article),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Resources", href: "/resources" },
            { name: "Insights", href: "/resources/insights" },
            { name: article.title, href: `/resources/insights/${article.slug}` },
          ]),
        ]}
      />
      <PageHero
        eyebrow={article.category}
        title={article.title}
        intro={article.summary}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources" },
          { name: "Insights", href: "/resources/insights" },
          { name: "Article", href: `/resources/insights/${article.slug}` },
        ]}
      />
      <article className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl">
          {/* Meta bar */}
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-graphite/60">
            <span className="rounded-full bg-brass/10 px-3 py-1 text-xs font-semibold text-brass">
              {article.category}
            </span>
            <span>{article.readingTime}</span>
            <span>·</span>
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>

          {/* Key points */}
          <div className="mb-10 rounded-[2rem] border border-brass/20 bg-brass/5 p-7 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brass">
              Key takeaways
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-graphite/78">
              {article.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <svg className="mt-1 h-4 w-4 shrink-0 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Body */}
          <div className="prose-metti">
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <hr className="hr-brass" />
            <h2>Important note</h2>
            <p>{site.refinedDisclaimer}</p>
          </div>

          {/* Back link */}
          <Link
            href="/resources/insights"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brass transition hover:text-ink"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>
            Back to all insights
          </Link>
        </div>
      </article>
      <CTA title="Need Advice on This Topic?" />
    </>
  );
}
