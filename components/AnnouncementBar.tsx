"use client";

import { useState } from "react";
import Link from "next/link";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="relative z-[60] bg-ink text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center justify-center gap-2 text-xs sm:text-sm">
          <span className="inline-flex h-5 items-center rounded-full bg-brass/20 px-2 text-[10px] font-bold uppercase tracking-wider text-brass">
            New
          </span>
          <span className="text-white/80">
            Subscribe to our{" "}
            <Link href="/resources/newsletter" className="font-semibold text-brass underline decoration-brass/30 underline-offset-2 transition hover:decoration-brass">
              Legal Updates Newsletter
            </Link>{" "}
            — Ethiopian business law insights delivered to your inbox.
          </span>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
          aria-label="Dismiss announcement"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
