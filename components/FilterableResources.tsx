"use client";

import { useMemo, useState } from "react";

type Item = {
  title?: string;
  name?: string;
  category: string;
  summary: string;
  url?: string;
  website?: string;
  type?: string;
  year?: string;
  source?: string;
  notes?: string;
  lastReviewed: string;
};

export function FilterableResources({ items, label = "resources" }: { items: Item[]; label?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );
  const filtered = items.filter((item) => {
    const text = `${item.title ?? item.name} ${item.category} ${item.summary} ${item.source ?? ""} ${item.notes ?? ""}`.toLowerCase();
    return (category === "All" || item.category === category) && text.includes(query.toLowerCase());
  });

  return (
    <div className="mt-10">
      <div className="rounded-2xl border border-ink/8 bg-white p-4 shadow-sm lg:flex lg:items-center lg:gap-4">
        <label className="sr-only" htmlFor={`${label}-search`}>Search {label}</label>
        <div className="relative lg:flex-1">
          <svg className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            id={`${label}-search`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${label}...`}
            className="w-full rounded-xl border border-ink/8 bg-ivory py-3 pl-10 pr-4 text-sm outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/20"
          />
        </div>
        <label className="sr-only" htmlFor={`${label}-category`}>Filter by category</label>
        <select
          id={`${label}-category`}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="mt-3 w-full rounded-xl border border-ink/8 bg-ivory px-4 py-3 text-sm outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/20 lg:mt-0 lg:w-72"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-sm text-graphite/55">
        Showing {filtered.length} of {items.length} {label}
      </p>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {filtered.map((item) => {
          const url = item.url ?? item.website;
          return (
            <article
              key={`${item.title ?? item.name}-${item.category}`}
              className="card-lift rounded-[2rem] border border-ink/8 bg-white p-7 shadow-sm"
            >
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                <span>{item.category}</span>
                {item.type && <span>· {item.type}</span>}
                {item.year && <span>· {item.year}</span>}
              </div>
              <h3 className="mt-3 font-serif text-xl font-semibold text-ink lg:text-2xl">
                {item.title ?? item.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-graphite/76">{item.summary}</p>
              {item.notes && (
                <p className="mt-3 text-sm leading-7 text-graphite/60">
                  <strong className="text-ink">Notes:</strong> {item.notes}
                </p>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
                {item.source && (
                  <span className="rounded-full bg-ivory px-3 py-1 font-medium text-graphite/70">
                    Source: {item.source}
                  </span>
                )}
                <span className="rounded-full bg-ivory px-3 py-1 font-medium text-graphite/70">
                  Reviewed: {item.lastReviewed}
                </span>
              </div>
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brass transition hover:text-ink"
                >
                  Open official source
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              )}
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <div className="mt-8 rounded-2xl bg-white p-8 text-center">
          <p className="text-graphite/60">No matching {label} found. Try a different search term or category.</p>
        </div>
      )}
    </div>
  );
}
