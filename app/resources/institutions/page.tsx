import { FilterableResources } from "@/components/FilterableResources";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { institutions, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Ethiopian Legal & Regulatory Institutions Directory",
  description:
    "Explore a directory of Ethiopian legal, regulatory, tax, investment, court, business, and government institutions relevant to businesses, investors, NGOs, and organizations in Ethiopia.",
  path: "/resources/institutions",
});

export default function InstitutionsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ type: "CollectionPage", name: "Ethiopian Legal and Regulatory Institutions Directory", description: "Directory of selected Ethiopian legal, regulatory, tax, investment, court, business, and government institutions.", path: "/resources/institutions" }),
          itemListSchema({ name: "Selected Ethiopian legal and regulatory institutions", path: "/resources/institutions", items: institutions.map((i) => ({ name: i.name, summary: i.summary, url: i.website })) }),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }, { name: "Institutions Directory", href: "/resources/institutions" }]),
        ]}
      />
      <PageHero
        eyebrow="Institutions Directory"
        title="Ethiopian legal and regulatory institutions directory."
        intro="This directory provides a selected orientation to public bodies, regulators, authorities, courts, and institutions that may be involved in business, investment, compliance, tax, customs, employment, dispute, and sector-specific legal matters."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }, { name: "Institutions Directory", href: "/resources/institutions" }]}
      />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Directory" title="Search key institutions and regulators." intro="Institutional names, responsibilities, contact details, procedures, and official requirements may change. Confirm directly with the relevant institution or seek legal advice before acting." />
          <FilterableResources items={institutions} label="institutions" />
          <div className="mt-10 rounded-[2rem] border border-brass/20 bg-white p-6 text-sm leading-7 text-graphite/78 shadow-sm">
            <strong className="text-ink">Disclaimer:</strong> {site.refinedDisclaimer}
          </div>
        </div>
      </section>
    </>
  );
}
