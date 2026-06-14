import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Logo({
  compact = false,
  inverse = false,
}: {
  compact?: boolean;
  inverse?: boolean;
}) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label={`${site.name} homepage`}
    >
      <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-ink ring-1 ring-brass/20 transition-all group-hover:ring-brass/40 group-hover:shadow-glow">
        <Image
          src="/logo/metti-logo-transparent-512.png"
          alt={`${site.name} logo`}
          width={96}
          height={80}
          className="h-9 w-9 object-contain"
          priority
        />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span
            className={`block font-serif text-[17px] font-semibold tracking-tight ${
              inverse ? "text-white group-hover:text-brass" : "text-ink group-hover:text-navy"
            }`}
          >
            Metti Law Firm
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">
            Addis Ababa · Ethiopia
          </span>
        </span>
      )}
    </Link>
  );
}
