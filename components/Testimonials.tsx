"use client";

import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    quote:
      "Metti Law Firm provided clear, practical guidance throughout a complex investment structuring process. Their understanding of Ethiopian regulatory requirements saved us significant time and helped us navigate compliance with confidence.",
    name: "International Investment Client",
    role: "Investment & Regulatory Matter",
    initials: "IC",
    sector: "Investment",
  },
  {
    quote:
      "What sets Metti apart is their practical approach. They explain what the law means for our business decisions — not just the legal provisions in isolation. Our employment compliance review was handled with real care.",
    name: "Multinational Corporation",
    role: "Employment & Labour Matter",
    initials: "MC",
    sector: "Employment",
  },
  {
    quote:
      "We engaged Metti for a construction contract dispute. Their preparation was thorough, communication was clear, and they helped us reach a resolution that protected our commercial interests throughout.",
    name: "Construction & Infrastructure Client",
    role: "Dispute Resolution Matter",
    initials: "CI",
    sector: "Disputes",
  },
  {
    quote:
      "As an NGO operating in Ethiopia, compliance is everything. Metti Law Firm helped us navigate registration, governance, and operational legal requirements with clarity and reliability from the start.",
    name: "International NGO",
    role: "NGO Compliance & Governance",
    initials: "IN",
    sector: "NGO",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [paused, next]);

  const t = testimonials[active];

  return (
    <section
      className="grain-overlay relative overflow-hidden bg-radial-hero px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
      aria-label="Client testimonials"
    >
      <div className="hero-grid-pattern absolute inset-0 opacity-40" />
      <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-brass/8 blur-[90px] pointer-events-none" />
      <div className="absolute -right-32 bottom-0 h-56 w-56 rounded-full bg-brass/5 blur-[70px] pointer-events-none" />

      <div
        className="relative z-10 mx-auto max-w-4xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-5 flex items-center justify-center gap-2.5">
            <span className="h-px w-7 bg-brass" />
            <p className="type-eyebrow text-brass">Client Confidence</p>
            <span className="h-px w-7 bg-brass" />
          </div>
          <h2 className="font-serif text-display-sm font-light">
            Trusted by businesses and organisations across Ethiopia.
          </h2>
          {/* Disclaimer note */}
          <p className="mt-3 text-[0.72rem] text-white/30">
            Testimonials are paraphrased descriptions of client types and matters. No personal identification is included. [VERIFY BEFORE LAUNCH: Obtain written consent for any attributed testimonials.]
          </p>
        </div>

        {/* Quote area */}
        <div className="relative min-h-[220px] rounded-5xl border border-white/10 bg-white/4 p-8 backdrop-blur-sm sm:p-10 lg:p-12">
          {/* Quote mark */}
          <svg className="absolute left-8 top-8 h-8 w-8 text-brass/25 sm:left-10 sm:top-10" fill="currentColor" viewBox="0 0 32 32">
            <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
          </svg>

          <blockquote
            key={active}
            className="animate-fade-in pt-4 text-center text-lg leading-[1.85] text-white/80 sm:text-xl sm:leading-[1.85]"
          >
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          {/* Attribution */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass/18 font-serif text-sm font-semibold text-brass">
              {t.initials}
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[0.9rem] font-semibold text-white/88">{t.name}</p>
              <p className="text-[0.8rem] text-white/45">{t.role}</p>
            </div>
            <span className="hidden h-4 w-px bg-white/12 sm:block" />
            <span className="rounded-full bg-brass/15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brass">
              {t.sector}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-brass" : "w-1.5 bg-white/22 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
