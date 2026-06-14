import Link from "next/link";

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: { name: string; href: string }[];
  dark?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-8 text-sm ${dark ? "text-white/60" : "text-graphite/60"}`}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-1.5">
            {index > 0 && (
              <svg
                className="h-3.5 w-3.5 opacity-40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            )}
            {index === items.length - 1 ? (
              <span className="font-medium text-brass">{item.name}</span>
            ) : (
              <Link
                className="transition hover:text-brass"
                href={item.href}
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
