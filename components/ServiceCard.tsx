import Link from "next/link";
import { slugify } from "@/lib/slug";

type Service = {
  title: string;
  tagline: string;
  category: string;
  summary: string;
  helps?: string;
};

export function ServiceCard({ service }: { service: Service }) {
  const href = `/legal-services/${slugify(service.title)}`;

  return (
    <article className="service-card card-lift group relative flex h-full flex-col overflow-hidden rounded-4xl border border-ink-8 bg-white p-7 shadow-soft-sm transition-colors hover:border-brass/25">
      <div className="service-card-bar" />
      {/* Category badge */}
      <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-brass/7 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brass">
        {service.category}
      </div>
      <h3 className="font-serif text-[1.3rem] font-semibold leading-snug text-ink">{service.title}</h3>
      <p className="mt-1.5 text-[0.8125rem] font-semibold text-muted">{service.tagline}</p>
      <p className="mt-4 text-sm leading-7 text-graphite/75">{service.summary}</p>
      {service.helps && (
        <p className="mt-3 text-sm leading-7 text-graphite/58">
          <span className="font-bold text-navy/70">Who it helps: </span>
          {service.helps}
        </p>
      )}
      <div className="mt-auto flex flex-wrap gap-4 pt-6">
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-brass transition-colors group-hover:text-ink"
        >
          View service
          <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
        <Link
          href={`/contact?service=${slugify(service.title)}`}
          className="text-[0.8125rem] font-semibold text-graphite/55 underline-offset-4 transition hover:text-brass hover:underline"
        >
          Discuss this matter
        </Link>
      </div>
    </article>
  );
}
