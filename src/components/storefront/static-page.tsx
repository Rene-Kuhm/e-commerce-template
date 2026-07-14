import type { ReactNode } from "react";

export function StaticPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        {subtitle ? (
          <p className="mt-3 text-lg text-[color:var(--color-muted-foreground)]">
            {subtitle}
          </p>
        ) : null}
      </header>
      <div className="prose prose-neutral max-w-none text-[color:var(--color-foreground)] [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_p]:mt-3 [&_p]:text-[color:var(--color-muted-foreground)] [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-[color:var(--color-muted-foreground)] [&_li]:mt-1">
        {children}
      </div>
    </main>
  );
}
