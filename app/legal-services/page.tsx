import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceListSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Legal Services in Ethiopia — 17 Practice Areas",
  description:
    "Explore Metti Law Firm's 17 legal practice areas in Ethiopia: corporate law, banking, construction, employment, dispute resolution, tax, customs, IP, aviation, telecom, real estate, energy, NGO compliance, and regulatory advisory in Addis Ababa.",
  path: "/legal-services",
  keywords: [
    "legal services Ethiopia",
    "Ethiopian practice areas",
    "corporate law Ethiopia",
    "employment law Ethiopia",
    "tax law Ethiopia",
    "dispute resolution Ethiopia",
  ],
});

export default function LegalServicesPage() {
  const categories = Array.from(new Set(services.map((s) => s.category)));
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Legal Services in Ethiopia — Metti Law Firm",
            description:
              "Full-service legal support across corporate, regulatory, employment, tax, customs, dispute resolution, finance, infrastructure, and sector-specific matters in Ethiopia.",
            path: "/legal-services",
          }),
          serviceListSchema(),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Legal Services", href: "/legal-services" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Legal Services"
        title="Full-service legal support for operating in Ethiopia."
        intro="Advisory, documentation, compliance, negotiation, and representation support across a wide range of business, investment, regulatory, institutional, and sector-specific matters."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Legal Services", href: "/legal-services" },
        ]}
      />

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Practice Areas"
            title="Legal services organised around client needs."
            intro="These service descriptions are general. Legal advice should be sought in relation to the specific facts and circumstances of each matter."
          />

          {/* Category filter chips */}
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-soft-sm ring-1 ring-ink-8"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Service grid */}
          <div className="stagger-children mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-14 rounded-4xl border border-ink-8 bg-ivory p-7 text-center">
            <div className="mx-auto max-w-3xl">
              <p className="type-eyebrow mb-2 text-graphite/45">Legal notice</p>
              <p className="text-sm leading-7 text-graphite/60">
                The service descriptions above are for general information only and do not constitute
                legal advice. Whether a particular matter falls within any of these areas depends on
                the specific facts and circumstances. Specific legal advice should be sought in
                relation to each matter.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Discuss Your Legal Matter"
        text="Not sure which practice area fits your situation? Contact the firm with a brief description and the team will help you identify the right next step."
      />
    </>
  );
}
