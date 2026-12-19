import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="bg-white rounded-3xl border border-[var(--color-border)] p-10 shadow-card">
        <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-sand-dark)] font-semibold">
          404 · Trail Not Found
        </span>
        <h1 className="font-serif-display text-4xl font-bold text-[var(--color-forest)] mt-3">
          This mountain path doesn&apos;t exist.
        </h1>
        <p className="text-sm text-[var(--color-muted)] mt-3">
          Return to our curated Jammu &amp; Kashmir destinations or browse tour packages.
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <Link
            href="/"
            className="px-6 py-2.5 rounded-full bg-[var(--color-forest)] text-white text-xs font-semibold"
          >
            Back to Home
          </Link>
          <Link
            href="/packages"
            className="px-6 py-2.5 rounded-full border border-[var(--color-forest)] text-[var(--color-forest)] text-xs font-semibold"
          >
            View Packages
          </Link>
        </div>
      </div>
    </div>
  );
}
