import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="text-xs uppercase tracking-widest text-[color:var(--color-muted-foreground)]">
        404
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">Pagina no encontrada</h1>
      <p className="max-w-xl text-[color:var(--color-muted-foreground)]">
        La pagina que buscas no existe o se movio. Volve al inicio para seguir
        explorando.
      </p>
      <Link
        href="/es-AR"
        className="mt-4 rounded-[var(--radius)] bg-[color:var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[color:var(--color-primary-foreground)] transition-transform duration-[var(--duration)] ease-[var(--ease-out-soft)] hover:scale-[1.02]"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
