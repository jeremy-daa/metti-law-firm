import { FilterableResources } from "@/components/FilterableResources";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { laws, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Ethiopian Laws and Policies — Legal Reference Library",
  description:
    "Browse selected Ethiopian laws, regulations, policies, proclamations, directives, and legal references relevant to businesses, investors, NGOs, and organizations operating in Ethiopia.",
  path: "/resources/laws-and-policies",
});

export default function LawsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ type: "CollectionPage", name: "Ethiopian Laws and Policies", description: "Selected Ethiopian laws, regulations, policies, proclamations, directives, and legal references relevant to businesses and organizations.", path: "/resources/laws-and-policies" }),
          itemListSchema({ name: "Selected Ethiopian laws and policies", path: "/resources/laws-and-policies", items: laws.map((l) => ({ title: l.title, summary: l.summary, url: l.url })) }),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }, { name: "Laws & Policies", href: "/resources/laws-and-policies" }]),
        ]}
      />
      <PageHero
        eyebrow="Laws & Policies"
        title="Selected Ethiopian legal references."
        intro="This legal reference library is designed to support general awareness for businesses, investors, NGOs, institutions, and organizations operating in Ethiopia."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }, { name: "Laws & Policies", href: "/resources/laws-and-policies" }]}
      />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Reference Library" title="Search laws, policies, and official source links." intro="Legal materials may be amended, repealed, replaced, or interpreted differently over time. Verify current status before relying on any law, regulation, directive, or policy." />
          <FilterableResources items={laws} label="laws and policies" />
          <div className="mt-10 rounded-[2rem] border border-brass/20 bg-white p-6 text-sm leading-7 text-graphite/78 shadow-sm">
            <strong className="text-ink">Disclaimer:</strong> {site.refinedDisclaimer}
          </div>
        </div>
      </section>
    </>
  );
}
