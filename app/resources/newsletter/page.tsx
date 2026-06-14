import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, subscribeActionSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Legal Updates Newsletter — Ethiopian Business Law",
  description:
    "Subscribe to Metti Law Firm's legal updates newsletter for selected insights on Ethiopian business law, regulatory developments, investment, employment, tax, customs, and legal compliance matters.",
  path: "/resources/newsletter",
});

export default function NewsletterPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: "Legal Updates Newsletter", description: "Subscribe to legal and regulatory updates from Metti Law Firm.", path: "/resources/newsletter" }),
          subscribeActionSchema(),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }, { name: "Newsletter", href: "/resources/newsletter" }]),
        ]}
      />
      <PageHero
        eyebrow="Newsletter"
        title="Legal updates from Ethiopia, explained clearly."
        intro="Metti Law Firm's Legal Updates Newsletter is designed for businesses, investors, NGOs, institutions, and organizations that want practical updates on legal issues affecting operations in Ethiopia."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }, { name: "Newsletter", href: "/resources/newsletter" }]}
      />
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <SectionHeader eyebrow="Subscribe" title="Receive selected legal and regulatory updates." intro="Newsletter topics may include business law, investment, employment, tax, customs, banking, finance, dispute resolution, construction, infrastructure, NGO compliance, and sector-specific legal developments." />
            <div className="stagger-children mt-8 grid gap-3 text-sm leading-7 text-graphite/78">
              {["Business and corporate law updates", "Investment and regulatory developments", "Employment and labour updates", "Tax and customs developments", "New legal insights from the firm"].map((item) => (
                <p key={item} className="flex items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-sm">
                  <svg className="h-4 w-4 shrink-0 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </p>
              ))}
            </div>
          </div>
          <form className="rounded-[2.5rem] border border-ink/8 bg-white p-7 shadow-soft lg:p-8">
            <h2 className="font-serif text-2xl font-semibold text-ink">Subscribe to updates</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <NField label="Full name" name="nl-name" />
              <NField label="Organization" name="nl-org" />
            </div>
            <NField label="Email address" name="nl-email" type="email" />
            <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="interest">Area of interest</label>
            <select id="interest" className="mt-2 w-full rounded-xl border border-ink/8 bg-ivory px-4 py-3 text-sm outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/20">
              <option>All updates</option>
              <option>Corporate & Commercial</option>
              <option>Employment</option>
              <option>Tax & Customs</option>
              <option>Investment</option>
              <option>Regulatory Updates</option>
            </select>
            <label className="mt-5 flex gap-3 text-sm leading-6 text-graphite/70">
              <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-ink/20 accent-brass focus:ring-brass" />
              <span>I agree to receive legal updates and informational materials from Metti Law Firm. I understand that the newsletter is for general informational purposes only and does not constitute legal advice.</span>
            </label>
            <button type="submit" className="mt-6 w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy hover:shadow-gold sm:w-auto">
              Subscribe to Legal Updates
            </button>
            <p className="mt-5 text-xs leading-6 text-graphite/55">{site.refinedDisclaimer}</p>
          </form>
        </div>
      </section>
    </>
  );
}

function NField({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div className="mt-4 first:mt-0">
      <label className="block text-sm font-semibold text-ink" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} className="mt-2 w-full rounded-xl border border-ink/8 bg-ivory px-4 py-3 text-sm outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/20" />
    </div>
  );
}
