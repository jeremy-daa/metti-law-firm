import Image from "next/image";
import Link from "next/link";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ButtonLink } from "@/components/ButtonLink";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonials } from "@/components/Testimonials";
import { services, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Full-Service Law Firm in Addis Ababa, Ethiopia",
  description:
    "Metti Law Firm is a full-service law firm in Addis Ababa, Ethiopia with 12+ years of experience providing practical legal counsel for businesses, investors, institutions, NGOs, and organizations across 17 practice areas.",
  path: "/",
  keywords: [
    "Ethiopia law firm",
    "Addis Ababa attorney",
    "best law firm Ethiopia",
    "corporate lawyer Addis Ababa",
    "foreign investment lawyer Ethiopia",
  ],
});

export default function HomePage() {
  const featured = services.slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Metti Law Firm — Full-Service Law Firm in Addis Ababa, Ethiopia",
            description:
              "Full-service law firm in Addis Ababa, Ethiopia providing practical legal counsel to businesses, investors, institutions, NGOs, and organizations across 17 practice areas.",
            path: "/",
          }),
          breadcrumbSchema([{ name: "Home", href: "/" }]),
        ]}
      />

      {/* ───────────────────── HERO ───────────────────── */}
      <section className="grain-overlay relative overflow-hidden bg-radial-hero text-white">
        <div className="hero-grid-pattern absolute inset-0" />
        {/* Ambient glows */}
        <div className="absolute -left-48 top-0 h-[560px] w-[560px] rounded-full bg-brass/10 blur-[130px] pointer-events-none" />
        <div className="absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-brass/6 blur-[100px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-white/8 py-5 lg:py-6">
            <p className="type-micro text-brass animate-fade-in">
              Established 2013 · Addis Ababa, Ethiopia
            </p>
            <div className="hidden items-center gap-4 text-xs text-white/45 sm:flex">
              <span>17 Practice Areas</span>
              <span className="h-3 w-px bg-white/20" />
              <span>English &amp; Amharic</span>
              <span className="h-3 w-px bg-white/20" />
              <span>Confidential</span>
            </div>
          </div>

          {/* Hero grid */}
          <div className="grid gap-14 pb-20 pt-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:pb-28 lg:pt-24">
            {/* Left: copy */}
            <div className="flex flex-col justify-center">
              {/* Eyebrow */}
              <div className="mb-7 flex items-center gap-3 animate-fade-up">
                <span className="h-px w-10 bg-brass" />
                <p className="type-eyebrow text-brass">Full-Service Legal Counsel</p>
              </div>

              <h1 className="type-display font-serif animate-fade-up text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[1.05] [animation-delay:80ms]">
                Legal guidance
                <span className="block mt-1 font-light text-white/55">you can act on.</span>
              </h1>

              <p className="mt-8 max-w-lg animate-fade-up text-[1.05rem] leading-[1.85] text-white/65 [animation-delay:160ms]">
                {site.name} supports businesses, investors, institutions, NGOs, and
                organizations with legal matters across transactions, compliance, employment,
                tax, customs, projects, disputes, and sector-specific regulation.
              </p>

              <div className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
                <Link href="/contact" className="btn-primary text-sm">
                  Request a Consultation
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link href="/legal-services" className="btn-outline text-sm">
                  Explore Services
                </Link>
              </div>

              {/* Trust signals */}
              <div className="mt-10 animate-fade-up border-t border-white/8 pt-8 [animation-delay:320ms]">
                <p className="type-micro mb-4 text-white/30">Trusted indicators</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { value: "12+", label: "Years of\npractice" },
                    { value: "17",  label: "Practice\nareas" },
                    { value: "100+", label: "Clients\nserved" },
                    { value: "2",   label: "Languages\nspoken" },
                  ].map(({ value, label }) => (
                    <div key={value} className="rounded-2xl border border-white/8 bg-white/4 p-4 text-center">
                      <span className="block font-serif text-2xl font-light text-brass">{value}</span>
                      <span className="mt-1 block whitespace-pre-line text-[0.7rem] leading-tight text-white/45">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: brand card */}
            <div className="relative hidden animate-scale-in items-center lg:flex [animation-delay:120ms]">
              <div className="w-full rounded-[2.5rem] border border-white/10 bg-white/4 p-6 shadow-soft backdrop-blur-sm">
                <div className="rounded-[2rem] border border-white/8 bg-ink/55 p-8">
                  {/* Logo */}
                  <div className="flex items-start justify-between">
                    <Image
                      src="/logo/metti-logo-transparent-1024.png"
                      alt="Metti Law Firm"
                      width={180}
                      height={144}
                      priority
                      className="h-24 w-auto object-contain opacity-90"
                    />
                    <span className="rounded-full bg-brass/15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-brass">
                      Est. 2013
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-6 h-px bg-white/8" />

                  {/* Firm summary */}
                  <h2 className="font-serif text-xl font-light leading-relaxed text-white/90">
                    Practical legal judgment for the Ethiopian business environment.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/50">
                    Clear analysis. Careful documentation. Responsive communication.
                    Confidential engagement.
                  </p>

                  {/* Practice clusters */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Corporate","Employment","Tax & Customs","Dispute Resolution","Regulatory"].map((t) => (
                      <span key={t} className="rounded-full border border-brass/18 px-3 py-1 text-[0.68rem] font-semibold text-brass/80">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTA row */}
                  <div className="mt-7 flex gap-3">
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brass/12 py-3 text-xs font-bold text-brass transition hover:bg-brass/20"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                      Call now
                    </a>
                    <a
                      href={`https://wa.me/${site.whatsappRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366]/12 py-3 text-xs font-bold text-[#25D366] transition hover:bg-[#25D366]/20"
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── STAT BAR ───────────────────── */}
      <section className="relative z-10 border-b border-ink-8 bg-ivory">
        <div className="stagger-children mx-auto grid max-w-7xl grid-cols-2 divide-x divide-ink-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {(
            [
              { target: 12, suffix: "+", label: "Years of experience" },
              { target: 17, suffix: "",  label: "Practice areas" },
              { target: 100, suffix: "+", label: "Clients served" },
              { target: 6,  suffix: "",  label: "Legal professionals" },
            ] as const
          ).map(({ target, suffix, label }) => (
            <div key={label} className="flex flex-col items-center justify-center py-7 text-center">
              <span className="font-serif text-[2.25rem] font-light text-brass">
                <AnimatedCounter target={target} suffix={suffix} />
              </span>
              <div className="stat-divider mx-auto" />
              <span className="type-small font-semibold text-graphite/65">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────── TRUST PILLARS ───────────────────── */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="stagger-children mx-auto grid max-w-7xl gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z", text: "Ethiopia-based legal expertise" },
            { icon: "M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z", text: "Strict confidentiality" },
            { icon: "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0", text: "Full-service capability" },
            { icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z", text: "Practical business judgment" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-3 rounded-2xl bg-ivory px-5 py-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brass/10">
                <svg className="h-4.5 w-4.5 h-4 w-4 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
              </div>
              <span className="text-sm font-semibold text-ink">{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────── ABOUT ───────────────────── */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
              <SectionHeader
                eyebrow="The Firm"
                title="Full-service legal counsel for business, investment, and institutional matters."
                intro="With 12 years of experience, Metti Law Firm helps clients understand legal risk, structure decisions, prepare documents, and navigate Ethiopia's legal and regulatory environment."
              />
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brass transition hover:text-ink"
              >
                Learn about the firm
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>

              {/* Client types */}
              <div className="mt-10 rounded-4xl border border-ink-8 bg-white p-6">
                <p className="type-eyebrow mb-4 text-graphite/50">Who we serve</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Businesses & companies",
                    "Foreign investors",
                    "Financial institutions",
                    "NGOs & nonprofits",
                    "Government & public entities",
                    "Developers & contractors",
                  ].map((t) => (
                    <div key={t} className="flex items-center gap-2 text-sm text-graphite/80">
                      <span className="h-1 w-1 rounded-full bg-brass shrink-0" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Value pillars */}
            <div className="stagger-children grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
                  title: "Practical judgment",
                  text: "Advice shaped for decision-making, not unnecessary legal complexity.",
                },
                {
                  icon: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z",
                  title: "Ethiopia-focused",
                  text: "Deep knowledge of local laws, institutions, procedures, and business realities.",
                },
                {
                  icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
                  title: "Responsible service",
                  text: "Confidentiality, careful review, ethical standards, and professional communication.",
                },
                {
                  icon: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008V7.5z",
                  title: "Sector awareness",
                  text: "Experience across regulated and commercial sectors, finance to infrastructure.",
                },
              ].map(({ icon, title, text }) => (
                <article key={title} className="card-lift rounded-4xl border border-ink-8 bg-white p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brass/10">
                    <svg className="h-5 w-5 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-graphite/72">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── SERVICES ───────────────────── */}
      <section className="section-weave bg-parchment-subtle px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="Legal Services"
              title="Support across the full spectrum of operating in Ethiopia."
              intro="Selected practice areas for businesses, investors, institutions, NGOs, and organizations."
            />
            <Link
              href="/legal-services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-brass transition hover:text-ink"
            >
              View all 17 services
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          <div className="stagger-children grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── HOW WE WORK ───────────────────── */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            center
            eyebrow="Our Approach"
            title="How we work with you."
            intro="A clear, structured engagement process built around your matter and your objectives."
          />
          <div className="stagger-children mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "We listen",
                text: "Every engagement begins with understanding your facts, objectives, timeline, and concerns.",
                icon: "M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z",
              },
              {
                num: "02",
                title: "We analyse",
                text: "Careful legal analysis of the applicable law, risk, options, and practical implications.",
                icon: "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z",
              },
              {
                num: "03",
                title: "We advise",
                text: "Clear, practical counsel in plain language so you can make informed decisions with confidence.",
                icon: "M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802",
              },
              {
                num: "04",
                title: "We deliver",
                text: "From documentation through negotiation and implementation, we support you through completion.",
                icon: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z",
              },
            ].map(({ num, title, text, icon }) => (
              <article key={num} className="relative rounded-4xl border border-ink-8 bg-ivory p-7">
                {/* Step number */}
                <span className="absolute right-6 top-5 font-serif text-5xl font-light text-ink/4 select-none">
                  {num}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass/10">
                  <svg className="h-5 w-5 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-graphite/70">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── TESTIMONIALS ───────────────────── */}
      <Testimonials />

      {/* ───────────────────── RESOURCES ───────────────────── */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            center
            eyebrow="Resources"
            title="Legal resources for Ethiopian business and regulatory context."
            intro="Practical insights, selected laws and policies, institution references, and legal updates for clients and organizations operating in Ethiopia."
          />
          <div className="stagger-children mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Insights",     href: "/resources/insights",             text: "Practical legal articles and business-focused commentary.", icon: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" },
              { title: "Laws & Policies", href: "/resources/laws-and-policies", text: "Selected legal references and official source links.",         icon: "M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" },
              { title: "Institutions",  href: "/resources/institutions",         text: "Ethiopian public institutions directory.",                  icon: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" },
              { title: "Newsletter",   href: "/resources/newsletter",            text: "Updates on legal and regulatory developments.",            icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" },
            ].map(({ title, href, text, icon }) => (
              <Link href={href} key={href} className="card-lift group rounded-4xl border border-ink-8 bg-ivory p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brass/10 transition-colors duration-300 group-hover:bg-brass">
                  <svg className="h-5 w-5 text-brass transition-colors duration-300 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-graphite/70">{text}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brass transition group-hover:text-ink">
                  Explore
                  <svg className="h-3 w-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
