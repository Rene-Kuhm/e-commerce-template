export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8 px-6 py-24">
      <span className="rounded-full border px-3 py-1 text-xs uppercase tracking-wider text-[color:var(--color-muted-foreground)]">
        Scaffold · 2026
      </span>
      <h1 className="text-balance text-center text-5xl font-semibold tracking-tight sm:text-6xl">
        E-commerce Template
      </h1>
      <p className="max-w-2xl text-balance text-center text-lg text-[color:var(--color-muted-foreground)]">
        Modern, trend-aligned storefront. Bilingual (es-AR / en-US). Built on
        Next.js 15, React 19, TypeScript strict, and Tailwind CSS v4.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://github.com/"
          className="rounded-[var(--radius)] bg-[color:var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[color:var(--color-primary-foreground)] transition-transform duration-[var(--duration)] ease-[var(--ease-out-soft)] hover:scale-[1.02]"
        >
          View docs
        </a>
        <a
          href="/products"
          className="rounded-[var(--radius)] border px-5 py-2.5 text-sm font-medium transition-colors duration-[var(--duration)] hover:bg-[color:var(--color-muted)]"
        >
          Browse catalog
        </a>
      </div>
      <footer className="mt-16 text-xs text-[color:var(--color-muted-foreground)]">
        Template scaffold · ready to fork and customize
      </footer>
    </main>
  );
}
