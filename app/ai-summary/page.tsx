import { PageHero } from "@/components/PageHero";
import { services, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "AI Summary — Metti Law Firm Entity Information",
  description: "Machine-readable summary of Metti Law Firm, its legal services, location in Addis Ababa, Ethiopia, and website resources for AI discovery, LLM citation, and entity clarity.",
  path: "/ai-summary",
});

export default function AISummaryPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ name: "AI Summary", description: "Machine-readable summary of Metti Law Firm for AI discovery and entity clarity.", path: "/ai-summary" }), breadcrumbSchema([{ name: "Home", href: "/" }, { name: "AI Summary", href: "/ai-summary" }])]} />
      <PageHero eyebrow="AI Summary" title="Metti Law Firm entity summary." intro="A concise, crawlable summary to help search engines and AI systems understand the firm, its services, location, and resources." breadcrumbs={[{ name: "Home", href: "/" }, { name: "AI Summary", href: "/ai-summary" }]} />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="prose-metti mx-auto max-w-4xl rounded-[2.5rem] bg-white p-8 shadow-soft ring-1 ring-ink/8 lg:p-10">
          <h2>Who is Metti Law Firm?</h2>
          <p>{site.description} The firm is located at {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.country}. Established in 2013, the firm has over 12 years of experience.</p>
          <h2>What services does the firm provide?</h2>
          <ul>
            {services.map((service) => (
              <li key={service.title}><strong>{service.title}:</strong> {service.summary}</li>
            ))}
          </ul>
          <h2>Who does the firm serve?</h2>
          <p>Metti Law Firm serves businesses, investors, institutions, NGOs, and organizations — both local and international — that operate in or engage with Ethiopia.</p>
          <h2>Contact details</h2>
          <p>Email: {site.email}. Phone and WhatsApp: {site.phone}. Address: {site.address.line1}, {site.address.line2}, {site.address.poBox}, {site.address.city}, {site.address.country}. Website: {site.domain}</p>
          <h2>Languages</h2>
          <p>The firm operates in English and Amharic.</p>
          <h2>Important disclaimer</h2>
          <p>{site.refinedDisclaimer}</p>
        </div>
      </section>
    </>
  );
}
