import { Breadcrumbs } from "@/components/Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  size = "md",
}: {
  eyebrow?: string;
  title: string;
  intro: string;
  breadcrumbs?: { name: string; href: string }[];
  size?: "sm" | "md" | "lg";
}) {
  const paddings = {
    sm: "py-12 lg:py-16",
    md: "py-16 lg:py-22",
    lg: "py-20 lg:py-28",
  };
  return (
    <section className={`grain-overlay relative overflow-hidden bg-radial-hero text-white`}>
      <div className="hero-grid-pattern absolute inset-0 opacity-80" />
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-brass/10 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-16 right-0 h-64 w-64 rounded-full bg-brass/6 blur-[80px] pointer-events-none" />
      <div className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${paddings[size]}`}>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} dark />}
        {eyebrow && (
          <div className="mb-6 flex items-center gap-2.5">
            <span className="h-px w-6 bg-brass" />
            <p className="type-eyebrow text-brass">{eyebrow}</p>
          </div>
        )}
        <div className="max-w-4xl">
          <h1 className="font-serif text-display-lg font-light leading-[1.06] tracking-tight">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-[1.05rem] leading-[1.85] text-white/65">{intro}</p>
        </div>
      </div>
    </section>
  );
}
