"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback, useRef } from "react";
import { navItems, site } from "@/data/site";
import { Logo } from "@/components/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setActiveDropdown(null); }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const closeMenu = useCallback(() => setOpen(false), []);

  const handleDropdownEnter = (href: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(href);
  };
  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-8 bg-ivory/96 shadow-soft-sm backdrop-blur-xl"
          : "border-b border-transparent bg-ivory/85 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.children && pathname.startsWith(item.href) && item.href !== "/");
            const hasChildren = !!item.children;
            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => hasChildren && handleDropdownEnter(item.href)}
                onMouseLeave={() => hasChildren && handleDropdownLeave()}
              >
                <Link
                  href={item.href}
                  className={`group flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.8125rem] font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-ink text-white"
                      : "text-graphite hover:bg-ink/6 hover:text-ink"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                  {hasChildren && (
                    <svg
                      className={`h-2.5 w-2.5 transition-transform duration-200 ${
                        activeDropdown === item.href ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 12 12"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path d="M3 5l3 3 3-3" />
                    </svg>
                  )}
                </Link>

                {/* Dropdown */}
                {hasChildren && item.children && (
                  <div
                    className={`absolute left-0 top-full mt-1 w-68 rounded-2xl border border-ink-8 bg-white p-2 shadow-soft transition-all duration-200 ${
                      activeDropdown === item.href
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-1.5 opacity-0"
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-graphite transition hover:bg-ivory hover:text-ink"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brass/10 text-[0.65rem] font-bold text-brass">
                          {child.label.charAt(0)}
                        </span>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {/* Our Team not in navItems as top-level, add here */}
          <Link
            href="/our-team"
            className={`rounded-full px-3.5 py-2 text-[0.8125rem] font-semibold transition-all duration-200 ${
              pathname === "/our-team" ? "bg-ink text-white" : "text-graphite hover:bg-ink/6 hover:text-ink"
            }`}
          >
            Our Team
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phoneRaw}`}
            className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-navy transition hover:text-brass"
            aria-label={`Call ${site.name}`}
          >
            <svg className="h-3.5 w-3.5 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="group relative overflow-hidden rounded-full bg-brass px-5 py-2.5 text-[0.8125rem] font-bold text-ink shadow-gold-sm transition-all hover:bg-brass-light hover:shadow-gold"
          >
            Book a Consultation
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-ink-12 bg-white transition hover:border-brass/30 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          <div className="flex h-4 w-5 flex-col items-center justify-between">
            <span className={`block h-0.5 w-full rounded-full bg-ink transition-all duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-0.5 w-full rounded-full bg-ink transition-all duration-300 ${open ? "scale-x-0 opacity-0" : ""}`} />
            <span className={`block h-0.5 w-full rounded-full bg-ink transition-all duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 top-[57px] z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-fade-in"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div
            id="mobile-nav"
            className="relative max-h-[calc(100vh-57px)] overflow-y-auto bg-ivory animate-slide-down"
            role="dialog"
            aria-label="Navigation menu"
          >
            <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-5 sm:px-6" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                      pathname === item.href ? "bg-ink text-white" : "bg-white text-ink hover:bg-parchment"
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <svg className="ml-auto h-3.5 w-3.5 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 grid gap-0.5 border-l-2 border-brass/25 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMenu}
                          className="rounded-lg px-4 py-2.5 text-sm font-medium text-graphite transition hover:bg-white hover:text-ink"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/our-team"
                onClick={closeMenu}
                className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                  pathname === "/our-team" ? "bg-ink text-white" : "bg-white text-ink hover:bg-parchment"
                }`}
              >
                Our Team
              </Link>

              {/* Mobile action buttons */}
              <div className="mt-4 grid gap-2 border-t border-ink-8 pt-5">
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-navy ring-1 ring-ink-8"
                >
                  <svg className="h-4 w-4 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  Call {site.phone}
                </a>
                <a
                  href={`https://wa.me/${site.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </a>
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="rounded-xl bg-brass px-4 py-3.5 text-center text-sm font-bold text-ink shadow-gold-sm transition hover:bg-brass-light"
                >
                  Book a Consultation
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
