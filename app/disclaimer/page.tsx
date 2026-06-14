import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description: "Disclaimer for Metti Law Firm website content, resources, contact forms, and general informational legal materials.",
  path: "/disclaimer",
  noIndex: true,
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ name: "Disclaimer", description: "Website disclaimer for Metti Law Firm.", path: "/disclaimer" }), breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Disclaimer", href: "/disclaimer" }])]} />
      <PageHero eyebrow="Legal Notice" title="Disclaimer." intro="Please read this notice before relying on any material published on this website." breadcrumbs={[{ name: "Home", href: "/" }, { name: "Disclaimer", href: "/disclaimer" }]} />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="prose-metti mx-auto max-w-3xl rounded-[2.5rem] bg-white p-8 shadow-soft ring-1 ring-ink/8 lg:p-10">
          <p>{site.disclaimer}</p>
          <p>Submitting a message through this website, sending an email, or contacting the firm by phone or WhatsApp does not by itself create a lawyer-client relationship. A formal engagement must be agreed before the firm acts on any legal matter.</p>
          <p>Information published in the Resources section may include links to official and public sources for general orientation. Laws, regulations, procedures, institutional requirements, and official links may change over time.</p>
        </div>
      </section>
    </>
  );
}
