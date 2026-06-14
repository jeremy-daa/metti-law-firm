export function SectionHeader({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && (
        <div className={`mb-5 flex items-center gap-2.5 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-7 bg-brass" />
          <p className="type-eyebrow text-brass">{eyebrow}</p>
        </div>
      )}
      <h2 className="font-serif text-display-md font-light text-ink">
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-[1rem] leading-[1.8] text-graphite/68 ${center ? "mx-auto max-w-2xl" : "max-w-xl"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
