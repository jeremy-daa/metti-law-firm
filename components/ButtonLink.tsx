import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "px-5 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-3.5 text-base",
  };
  const variantClasses = {
    primary:   "bg-brass text-ink hover:bg-brass-light shadow-gold-sm hover:shadow-gold",
    secondary: "bg-white/10 text-white ring-1 ring-white/22 hover:bg-white/17 hover:ring-white/32",
    ghost:     "text-navy ring-1 ring-navy/15 hover:bg-navy hover:text-white",
    outline:   "text-white border border-white/25 hover:bg-white/10 hover:border-white/4",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 ${sizeClasses[size]} ${variantClasses[variant]}`}
    >
      {children}
    </Link>
  );
}
