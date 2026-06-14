import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl rounded-[2.5rem] bg-white p-10 text-center shadow-soft ring-1 ring-ink/8 lg:p-14">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-brass/10">
          <span className="font-serif text-3xl font-semibold text-brass">404</span>
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 leading-8 text-graphite/70">
          The page you are looking for may have moved or may no longer be available.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy hover:shadow-gold"
          >
            Return Home
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-ink/12 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass"
          >
            Contact the Firm
          </Link>
        </div>
      </div>
    </section>
  );
}
