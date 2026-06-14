import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CTA } from "@/components/CTA";
import { faqs } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "FAQ — Frequently Asked Questions About Metti Law Firm",
  description:
    "Frequently asked questions about working with Metti Law Firm in Ethiopia: consultations, confidentiality, legal services, and the nature of website information.",
  path: "/faq",
});

export default function FAQPage() {
  const categories = Array.from(new Set(faqs.map((faq) => faq.category)));
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "FAQPage",
            name: "Frequently Asked Questions",
            description:
              "Answers to common questions about working with Metti Law Firm and using the website resources.",
            path: "/faq",
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "FAQ", href: "/faq" },
          ]),
          faqSchema(),
        ]}
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions."
        intro="General answers to common questions about contacting the firm, consultations, confidentiality, services, and website resources."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl space-y-8">
          {categories.map((category) => (
            <section
              key={category}
              className="reveal rounded-5xl bg-white p-7 shadow-soft-sm ring-1 ring-ink-8 lg:p-9"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="h-1 w-6 rounded-full bg-brass" />
                <h2 className="font-serif text-2xl font-light text-ink">{category}</h2>
              </div>
              <div className="divide-y divide-ink-8">
                {faqs
                  .filter((faq) => faq.category === category)
                  .map((faq) => (
                    <details key={faq.q} className="group py-5">
                      <summary className="flex cursor-pointer select-none items-center justify-between gap-4">
                        <span className="text-[0.9375rem] font-semibold leading-snug text-ink">
                          {faq.q}
                        </span>
                        <span className="faq-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ivory text-brass transition-transform duration-300">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                          </svg>
                        </span>
                      </summary>
                      <p className="mt-4 text-sm leading-7 text-graphite/72">{faq.a}</p>
                    </details>
                  ))}
              </div>
            </section>
          ))}

          {/* Legal notice */}
          <div className="rounded-4xl border border-ink-8 bg-ivory p-6 text-center">
            <p className="text-sm leading-7 text-graphite/60">
              These answers are for general information only and do not constitute legal advice.
              Specific legal advice should be sought in relation to the facts and circumstances of any
              particular matter.
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
