import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { team } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "About Metti Law Firm — Full-Service Ethiopian Law Firm Since 2013",
  description:
    "Learn about Metti Law Firm, a full-service law firm in Addis Ababa, Ethiopia with 12+ years of experience. Client-centered legal support for businesses, investors, NGOs, institutions, and organisations.",
  path: "/about",
  keywords: ["about Metti Law Firm", "Ethiopia law firm history", "Addis Ababa legal services"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "AboutPage",
            name: "About Metti Law Firm",
            description:
              "A full-service Ethiopian law firm with 12+ years of experience supporting businesses, investors, NGOs, and organisations.",
            path: "/about",
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="About the Firm"
        title="Legal support built around your business needs."
        intro="Metti Law Firm provides full-service legal counsel for clients who need clear, practical, and reliable legal guidance in Ethiopia."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
      />

      {/* ─── Who we are ─── */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-start">
          <SectionHeader
            eyebrow="Who We Are"
            title="A full-service Ethiopian law firm with 12 years of experience."
            intro="We understand that clients usually seek legal assistance when the matter is important: a business decision, regulatory approval, investment structure, employment concern, or dispute."
          />
          <div className="rounded-5xl bg-white p-8 shadow-soft ring-1 ring-ink-8 lg:p-10">
            <div className="prose-metti">
              <p>
                Our purpose is to help clients understand the legal issues involved, assess their
                options, and take the next step with greater clarity and confidence.
              </p>
              <p>
                The firm supports local and international clients with legal services designed to
                meet the practical demands of operating in Ethiopia. We combine careful legal
                analysis with professional judgment and a client-centred understanding of business
                realities.
              </p>
              <h2>Our client-centered philosophy</h2>
              <p>
                Good legal service begins with understanding the client&apos;s situation. Before
                recommending a solution, we seek to understand the relevant facts, the client&apos;s
                objectives, the legal risks, and the practical realities surrounding the matter.
              </p>
              <p>
                This allows us to provide advice that is not only legally informed, but also useful
                for decision-making — not just formally compliant with legal requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section className="bg-parchment-subtle px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            center
            eyebrow="Values"
            title="The principles that shape our service."
            intro="Our work is guided by clarity, confidentiality, careful analysis, responsiveness, and long-term trust."
          />
          <div className="stagger-children mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {[
              { title: "Integrity",         text: "Client matters handled with confidentiality, professionalism, and ethical responsibility.", icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" },
              { title: "Clarity",           text: "We explain legal issues in plain language so clients can make informed decisions.", icon: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
              { title: "Practical Judgment", text: "Legal analysis connected to real-world implications and business decisions.", icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" },
              { title: "Responsiveness",    text: "Timely communication and reliable follow-through on every matter we handle.", icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" },
              { title: "Trust",             text: "Long-term client relationships built on consistent quality and ethical conduct.", icon: "M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" },
            ].map(({ title, text, icon }) => (
              <article key={title} className="card-lift rounded-4xl border border-ink-8 bg-white p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brass/10">
                  <svg className="h-5 w-5 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-graphite/68">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Credentials (verifiable claims only) ─── */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Credentials"
            title="Verifiable information about the firm."
            intro="This section lists only claims that can be independently verified. Items flagged [VERIFY BEFORE LAUNCH] require confirmation from the firm before publication."
          />
          <div className="stagger-children mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Established 2013",
                text: "Metti Law Firm has been providing legal counsel in Ethiopia since 2013.",
                verified: true,
              },
              {
                title: "Full-service capability",
                text: "The firm covers 17 practice areas across corporate, regulatory, employment, tax, customs, disputes, finance, infrastructure, and sector-specific matters.",
                verified: true,
              },
              {
                title: "Ethiopian bar admission",
                text: "Attorneys at Metti Law Firm are admitted to practice law in Ethiopia. [VERIFY BEFORE LAUNCH: Add specific bar registration numbers and/or licensing body name.]",
                verified: false,
              },
              {
                title: "Bilingual service",
                text: "The firm provides services in both English and Amharic, serving local and international clients.",
                verified: true,
              },
              {
                title: "Professional memberships",
                text: "[VERIFY BEFORE LAUNCH: List verified bar associations, professional bodies, or chamber of commerce memberships relevant to the firm's practice.]",
                verified: false,
              },
              {
                title: "Team of legal professionals",
                text: "The firm employs legal and professional staff covering litigation, advisory, transactional, and administrative functions. Team bios are available on the Our Team page.",
                verified: true,
              },
            ].map(({ title, text, verified }) => (
              <article
                key={title}
                className={`rounded-4xl p-6 ${verified ? "border border-ink-8 bg-ivory" : "border border-amber-200/70 bg-amber-50/60"}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${verified ? "bg-brass/15" : "bg-amber-200"}`}>
                    {verified ? (
                      <svg className="h-3.5 w-3.5 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="h-3.5 w-3.5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-graphite/68">{text}</p>
                    {!verified && (
                      <span className="mt-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[0.65rem] font-bold text-amber-700">
                        [VERIFY BEFORE LAUNCH]
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Team preview ─── */}
      <section className="bg-parchment-subtle px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="The Team"
              title="Legal and professional staff."
              intro="Metti Law Firm is supported by legal, business development, finance, and administrative professionals."
            />
            <Link
              href="/our-team"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-brass transition hover:text-ink"
            >
              Meet the full team
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          <div className="stagger-children grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {team.slice(0, 3).map((member, index) => (
              <article
                key={member.name}
                className={`card-lift rounded-5xl border bg-white p-7 ${index === 0 ? "border-brass/25 ring-1 ring-brass/12" : "border-ink-8"}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-radial-hero font-serif text-xl font-light text-brass shadow-soft-sm">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink">{member.name}</h3>
                    <p className="type-micro mt-0.5 text-brass">{member.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-graphite/68">{member.bio[0]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Work With Metti Law Firm"
        text="If your business, institution, investment project, NGO, or organisation needs legal support in Ethiopia, contact the firm to discuss the next appropriate step."
      />
    </>
  );
}
