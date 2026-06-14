import Link from "next/link";
import { navItems, services, site } from "@/data/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const practiceGroups = [
    { name: "Corporate Services",       slug: "corporate-services" },
    { name: "Employment",               slug: "employment" },
    { name: "Tax & Customs",            slug: "tax-and-customs" },
    { name: "Dispute Resolution",       slug: "dispute-resolution" },
    { name: "Banking & Finance",        slug: "banking-and-financial-services" },
    { name: "Regulatory Advisory",      slug: "regulatory-and-government-affairs" },
  ];

  return (
    <footer className="bg-ink text-white">
      {/* Newsletter bar */}
      <div className="border-b border-white/8">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
          <div>
            <p className="type-eyebrow mb-2 text-brass">Stay Informed</p>
            <h2 className="font-serif text-2xl font-light">
              Subscribe to legal updates from Ethiopia.
            </h2>
            <p className="mt-2 text-sm text-white/48">
              Practical insights on Ethiopian business law, tax, employment, and regulatory developments.
            </p>
          </div>
          <Link
            href="/resources/newsletter"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-ink transition hover:bg-brass-light hover:shadow-gold whitespace-nowrap"
          >
            Subscribe to Newsletter
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_.8fr_.8fr_1fr] lg:gap-12 lg:px-8">
        {/* Brand column */}
        <div>
          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/8">
            <Logo inverse />
            <p className="mt-5 text-sm leading-7 text-white/55">
              Full-service legal counsel for businesses, investors, institutions, NGOs, and
              organizations operating in Ethiopia. Established 2013.
            </p>
            {/* Contact micro-links */}
            <div className="mt-5 grid gap-2">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-xs font-semibold text-white/45 transition hover:text-brass"
              >
                <svg className="h-3.5 w-3.5 text-brass/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                {site.email}
              </a>
              <a
                href={`tel:${site.phoneRaw}`}
                className="flex items-center gap-2 text-xs font-semibold text-white/45 transition hover:text-brass"
              >
                <svg className="h-3.5 w-3.5 text-brass/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                {site.phone}
              </a>
            </div>
            {/* Social row */}
            <div className="mt-5 flex gap-2">
              <a href={`mailto:${site.email}`} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/8 text-white/55 transition hover:bg-brass hover:text-white" aria-label="Email">
                <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
              </a>
              <a href={`tel:${site.phoneRaw}`} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/8 text-white/55 transition hover:bg-brass hover:text-white" aria-label="Phone">
                <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
              </a>
              <a href={`https://wa.me/${site.whatsappRaw}`} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/8 text-white/55 transition hover:bg-[#25D366] hover:text-white" aria-label="WhatsApp">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="type-eyebrow mb-5 text-brass">Navigate</h3>
          <div className="grid gap-2.5 text-sm text-white/58">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit transition hover:text-brass">
                {item.label}
              </Link>
            ))}
            <Link href="/our-team" className="w-fit transition hover:text-brass">Our Team</Link>
            <Link href="/ai-summary" className="w-fit transition hover:text-brass">AI Summary</Link>
          </div>
        </div>

        {/* Practice areas */}
        <div>
          <h3 className="type-eyebrow mb-5 text-brass">Practice Areas</h3>
          <div className="grid gap-2.5 text-sm text-white/58">
            {practiceGroups.map(({ name, slug }) => (
              <Link
                key={slug}
                href={`/legal-services/${slug}`}
                className="w-fit transition hover:text-brass"
              >
                {name}
              </Link>
            ))}
            <Link href="/legal-services" className="w-fit font-semibold text-brass/75 transition hover:text-brass">
              View all 17 →
            </Link>
          </div>
        </div>

        {/* Contact details */}
        <div>
          <h3 className="type-eyebrow mb-5 text-brass">Contact</h3>
          <address className="not-italic">
            <p className="text-sm font-semibold text-white/85">{site.shortName}</p>
            <p className="mt-2 text-sm leading-7 text-white/48">
              {site.address.line1}<br />
              {site.address.line2}<br />
              {site.address.poBox}<br />
              {site.address.city}, {site.address.country}
            </p>
          </address>
          <div className="mt-5 grid gap-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-brass px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-brass-light hover:shadow-gold-sm"
            >
              Book a Consultation
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          {/* Hours */}
          <div className="mt-5 border-t border-white/8 pt-4">
            <p className="type-micro text-white/30">Office hours</p>
            <p className="mt-1.5 text-xs text-white/45">Mon – Fri: 08:30 – 17:30</p>
            <p className="text-xs text-white/30">Ethiopian Standard Time (EAT, UTC+3)</p>
          </div>
        </div>
      </div>

      {/* Disclaimer + legal bar */}
      <div className="border-t border-white/8">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <p className="text-[0.72rem] leading-[1.7] text-white/28">
            {site.refinedDisclaimer} Sending a message, email, or form submission to Metti Law Firm
            does not by itself create a lawyer-client relationship. A formal engagement must be
            agreed before the firm acts on a legal matter.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-white/28">
              © {year} {site.legalName}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-white/35">
              <Link href="/privacy-policy" className="transition hover:text-white/65">Privacy Policy</Link>
              <Link href="/disclaimer" className="transition hover:text-white/65">Disclaimer</Link>
              <Link href="/sitemap.xml" className="transition hover:text-white/65">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
