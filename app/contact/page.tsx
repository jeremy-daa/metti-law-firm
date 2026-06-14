import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Contact Metti Law Firm — Legal Consultation in Addis Ababa",
  description:
    "Contact Metti Law Firm in Addis Ababa, Ethiopia for legal support in corporate, regulatory, employment, tax, customs, dispute resolution, investment, and business-related matters. Phone, email, or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "ContactPage",
            name: "Contact Metti Law Firm",
            description: "Contact Metti Law Firm in Addis Ababa, Ethiopia for legal consultation inquiries.",
            path: "/contact",
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title="Contact Metti Law Firm."
        intro="If you need legal support in Ethiopia, contact the firm to discuss your matter and understand the next appropriate step. All inquiries are treated confidentially."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Office details */}
            <div className="rounded-5xl bg-white p-8 shadow-soft ring-1 ring-ink-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="h-px w-6 bg-brass" />
                <p className="type-eyebrow text-brass">Office</p>
              </div>
              <h2 className="font-serif text-2xl font-light text-ink">Office details</h2>
              <address className="mt-5 not-italic text-sm leading-8 text-graphite/72">
                <strong className="font-semibold text-ink">{site.shortName}</strong><br />
                {site.address.line1}<br />
                {site.address.line2}<br />
                {site.address.poBox}<br />
                {site.address.city}, {site.address.country}
              </address>
              <div className="mt-6 grid gap-2.5">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 rounded-xl bg-ivory px-4 py-3 text-sm font-semibold text-navy transition hover:bg-brass/8 hover:text-brass"
                >
                  <svg className="h-4 w-4 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {site.email}
                </a>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="flex items-center gap-3 rounded-xl bg-ivory px-4 py-3 text-sm font-semibold text-navy transition hover:bg-brass/8 hover:text-brass"
                >
                  <svg className="h-4 w-4 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {site.phone}
                </a>
                <a
                  href={`https://wa.me/${site.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-[#25D366]/8 px-4 py-3 text-sm font-semibold text-[#1a9647] transition hover:bg-[#25D366]/15"
                >
                  <svg className="h-4 w-4 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-5xl bg-white p-7 ring-1 ring-ink-8">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="h-px w-6 bg-brass" />
                <p className="type-eyebrow text-brass">Hours</p>
              </div>
              <h2 className="font-serif text-xl font-light text-ink">Office hours</h2>
              <div className="mt-4 grid gap-2 text-sm">
                <div className="flex justify-between text-graphite/75">
                  <span>Monday – Friday</span>
                  <span className="font-semibold text-ink">08:30 – 17:30</span>
                </div>
                <div className="flex justify-between text-graphite/55">
                  <span>Saturday</span>
                  <span>By appointment</span>
                </div>
                <div className="flex justify-between text-graphite/55">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-graphite/40">Ethiopian Standard Time (EAT, UTC+3)</p>
            </div>

            {/* Confidentiality note */}
            <div className="rounded-3xl border border-brass/20 bg-brass/4 p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brass/15">
                  <svg className="h-4 w-4 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">Confidential inquiry</p>
                  <p className="mt-1 text-xs leading-6 text-graphite/65">
                    Your inquiry will be treated as confidential. Please provide only a general
                    description of your matter at this stage. Do not send sensitive documents before
                    a formal engagement is agreed.
                  </p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="overflow-hidden rounded-5xl bg-parchment ring-1 ring-ink-8">
              <div className="flex h-44 items-center justify-center bg-parchment/60">
                <div className="text-center">
                  <svg className="mx-auto h-8 w-8 text-brass/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <p className="mt-2 text-xs text-graphite/50">
                    [VERIFY BEFORE LAUNCH: Embed Google Maps here]
                  </p>
                  <p className="mt-1 text-xs font-semibold text-graphite/70">
                    Bole Road, Genet Limat Building
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
