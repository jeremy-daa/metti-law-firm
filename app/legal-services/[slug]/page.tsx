import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, servicePageSchema, webPageSchema } from "@/lib/schema";
import { getServiceContent } from "@/lib/serviceContent";
import { slugify } from "@/lib/slug";

type Params = { slug: string };

function findService(slug: string) {
  return services.find((service) => slugify(service.title) === slug);
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: slugify(service.title) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};
  const title = `${service.title} in Ethiopia`;
  const description = `${service.title} support in Addis Ababa, Ethiopia. Metti Law Firm helps clients assess legal risk, documents, compliance, process, and next steps.`;
  return buildMetadata({
    title,
    description,
    path: `/legal-services/${slug}`,
    keywords: [
      `${service.title} Ethiopia`,
      `${service.title} Addis Ababa`,
      `${service.category} lawyer Ethiopia`,
      "legal services in Ethiopia",
    ],
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const content = getServiceContent();
  const related = services
    .filter((item) => item.title !== service.title && item.category === service.category)
    .slice(0, 3);
  const fallbackRelated = related.length ? related : services.filter((item) => item.title !== service.title).slice(0, 3);
  const path = `/legal-services/${slug}`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: `${service.title} in Ethiopia`,
            description: service.summary,
            path,
          }),
          servicePageSchema(service, path),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Legal Services", href: "/legal-services" },
            { name: service.title, href: path },
          ]),
        ]}
      />
      <PageHero
        eyebrow={service.category}
        title={`${service.title} in Ethiopia.`}
        intro={`${service.tagline}. ${service.summary}`}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Legal Services", href: "/legal-services" },
          { name: service.title, href: path },
        ]}
      />

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.78fr_1.22fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[2rem] border border-ink/8 bg-white p-7 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">Service snapshot</p>
              <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">How this service helps</h2>
              <p className="mt-4 text-sm leading-7 text-graphite/75">{service.helps}</p>
              <div className="mt-6 grid gap-3 text-sm text-graphite/72">
                <div className="rounded-2xl bg-ivory p-4"><strong className="text-ink">Category:</strong> {service.category}</div>
                <div className="rounded-2xl bg-ivory p-4"><strong className="text-ink">Typical support:</strong> advisory, drafting, review, negotiation, compliance, and representation where appropriate.</div>
                <div className="rounded-2xl bg-ivory p-4"><strong className="text-ink">Important note:</strong> final advice depends on the facts, documents, deadlines, and applicable legal requirements.</div>
              </div>
              <Link
                href={`/contact?service=${slug}`}
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-brass hover:text-ink"
              >
                Discuss this matter
              </Link>
            </div>
          </aside>

          <div className="space-y-14">
            <section className="rounded-[2.25rem] bg-white p-8 shadow-sm ring-1 ring-ink/8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">Scope</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">What this service may cover.</h2>
              <p className="mt-5 leading-8 text-graphite/78">{service.summary}</p>
              <p className="mt-4 leading-8 text-graphite/78">
                The firm’s role is to help clients move from uncertainty to a clearer legal position: what the issue is, what documents matter, which institutions or counterparties may be involved, what options are available, and what steps should be taken before a decision is made.
              </p>
            </section>

            <section>
              <SectionHeader eyebrow="When to seek advice" title="Common situations where early legal review helps." />
              <div className="mt-8 grid gap-4">
                {content.situations.map((item) => (
                  <div key={item} className="rounded-2xl border border-ink/8 bg-white p-5 text-sm leading-7 text-graphite/76 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeader eyebrow="Process" title="A calm, documented, and practical legal workflow." />
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {content.process.map((step, index) => (
                  <article key={step} className="rounded-[2rem] bg-ivory p-6 ring-1 ring-ink/8">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brass/10 font-serif text-lg font-semibold text-brass">
                      {index + 1}
                    </span>
                    <p className="mt-4 text-sm leading-7 text-graphite/78">{step}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[2.25rem] bg-ink p-8 text-white lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">Documents</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold">What to prepare before contacting the firm.</h2>
              <ul className="mt-6 grid gap-4">
                {content.documents.map((doc) => (
                  <li key={doc} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/72">
                    {doc}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-7 text-white/55">
                Please avoid sending highly confidential information until the firm confirms the appropriate intake and engagement process.
              </p>
            </section>
          </div>
        </div>
      </section>

      <section className="bg-parchment/50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Related services" title="Connected legal areas to consider." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((item) => (
              <ServiceCard key={item.title} service={item} />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
