"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== "undefined" && !localStorage.getItem("metti-cookie-consent")) {
        setShow(true);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const accept = () => {
    localStorage.setItem("metti-cookie-consent", "accepted");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 animate-fade-up p-4 sm:p-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-2xl border border-ink/10 bg-white/95 px-6 py-5 shadow-soft backdrop-blur-lg sm:flex-row sm:justify-between">
        <p className="text-sm leading-6 text-graphite/80">
          This website uses essential cookies for functionality. No tracking or advertising cookies are used.{" "}
          <Link href="/privacy-policy" className="font-semibold text-brass hover:text-ink">
            Privacy Policy
          </Link>
        </p>
        <button
          onClick={accept}
          className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
