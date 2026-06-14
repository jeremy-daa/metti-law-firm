import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { team } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { attorneyListSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Our Team — Legal Professionals at Metti Law Firm",
  description:
    "Meet the legal and professional team at Metti Law Firm in Addis Ababa, Ethiopia. Our attorneys, business development, finance, and administrative professionals provide practical, responsive, and client-centred legal support.",
  path: "/our-team",
  keywords: ["Ethiopian lawyer", "Metti Tadele", "Addis Ababa attorney", "Ethiopia legal team"],
});

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Our Team — Metti Law Firm",
            description: "Meet the legal and professional team at Metti Law Firm.",
            path: "/our-team",
          }),
          attorneyListSchema(),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Our Team", href: "/our-team" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Our Team"
        title="The professionals behind Metti Law Firm."
        intro="Metti Law Firm is supported by legal, business development, finance, and administrative professionals working together to provide practical, responsive, and client-centred legal support in Ethiopia."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Our Team", href: "/our-team" },
        ]}
      />

      {/* Disclaimer note */}
      <div className="border-b border-ink-8 bg-amber-50/60 px-4 py-3 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-7xl text-center text-xs text-amber-700">
          <strong>[VERIFY BEFORE LAUNCH]</strong> — Replace initials avatars with real team photos. Confirm all names, titles, and biographies with each team member before publication.
        </p>
      </div>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6">
          {team.map((member, index) => (
            <article
              key={member.name}
              className={`reveal grid gap-8 rounded-5xl border bg-white p-7 shadow-soft-sm lg:grid-cols-[240px_1fr] lg:p-9 ${
                index === 0 ? "border-brass/25 ring-1 ring-brass/12" : "border-ink-8"
              }`}
            >
              {/* Profile column */}
              <div className="flex flex-col">
                {/* Avatar */}
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-radial-hero font-serif text-3xl font-light text-brass shadow-soft-sm">
                    {member.initials}
                  </div>
                  {index === 0 && (
                    <span className="absolute -right-2 -top-2 rounded-full bg-brass px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-ink">
                      Managing Partner
                    </span>
                  )}
                  {/* [VERIFY] photo placeholder note */}
                  <p className="mt-2 text-[0.65rem] text-amber-600">[Replace with photo]</p>
                </div>

                <div className="mt-5">
                  <h2 className="font-serif text-xl font-semibold text-ink">{member.name}</h2>
                  <p className="type-eyebrow mt-1.5 text-brass">{member.role}</p>
                </div>

                {/* Team category badge */}
                <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-brass/8 px-3 py-1 text-[0.68rem] font-bold text-brass">
                  {index < 3 ? "Legal Team" : "Professional Team"}
                </div>

                {/* Contact hint */}
                <a
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-graphite/50 transition hover:text-brass"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  Contact via firm
                </a>
              </div>

              {/* Bio column */}
              <div className="prose-metti max-w-3xl">
                {member.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {/* Credential verification note */}
                <p className="mt-4 rounded-2xl bg-amber-50/70 px-4 py-3 text-xs text-amber-700">
                  [VERIFY BEFORE LAUNCH] Add verified bar admission details, year of call, relevant certifications, and professional memberships for this team member.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTA
        title="Work With Our Team"
        text="If your business, institution, investment project, NGO, or organisation needs legal support in Ethiopia, contact Metti Law Firm to discuss the next appropriate step."
      />
    </>
  );
}
