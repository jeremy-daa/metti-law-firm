import Link from "next/link";
import { site } from "@/data/site";

export function CTA({
  title = "Discuss Your Legal Matter With Us",
  text = "Share a brief description of your matter and our team will help you identify the next appropriate step.",
  dark = false,
}: {
  title?: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <section className="reveal px-4 py-16 sm:px-6 lg:px-8">
      <div className="grain-overlay relative mx-auto max-w-7xl overflow-hidden rounded-5xl bg-radial-hero text-white shadow-soft">
        <div className="hero-grid-pattern absolute inset-0" />
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brass/14 blur-[60px] pointer-events-none" />
        <div className="absolute -bottom-16 left-20 h-48 w-48 rounded-full bg-brass/8 blur-[50px] pointer-events-none" />

        <div className="relative z-10 px-8 py-12 sm:px-12 sm:py-14 lg:px-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-5 flex items-center gap-2.5">
                <span className="h-px w-6 bg-brass" />
                <p className="type-eyebrow text-brass">Next Step</p>
              </div>
              <h2 className="font-serif text-display-sm font-light">{title}</h2>
              <p className="mt-4 max-w-2xl text-[1rem] leading-[1.8] text-white/65">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:flex-col">
              <Link href="/contact" className="btn-primary whitespace-nowrap text-sm">
                Book a Consultation
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href={`tel:${site.phoneRaw}`}
                className="btn-outline whitespace-nowrap text-sm"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
