import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { getCurrentUser } from "@/lib/auth/server";
import Link from "next/link";
import type { Locale } from "@/types";

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("account.title")}
        </h1>
        <p className="mt-3 text-[color:var(--color-muted-foreground)]">
          {t("account.signInPrompt")}
        </p>
        <button
          type="button"
          disabled
          className="mt-6 inline-flex rounded-[var(--radius)] bg-[color:var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[color:var(--color-primary-foreground)] opacity-60"
        >
          {t("account.signInButton")}
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        {t("account.title")}
      </h1>
      <p className="mt-2 text-lg text-[color:var(--color-muted-foreground)]">
        {t("account.hello", { name: user.name })}
      </p>

      <nav aria-label="account" className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link
          href={`/${locale}/account/orders`}
          className="rounded-[var(--radius-lg)] border p-5 transition-colors hover:bg-[color:var(--color-muted)]"
        >
          <p className="text-sm font-semibold">{t("account.orders")}</p>
        </Link>
        <Link
          href={`/${locale}/account/addresses`}
          className="rounded-[var(--radius-lg)] border p-5 transition-colors hover:bg-[color:var(--color-muted)]"
        >
          <p className="text-sm font-semibold">{t("account.addresses")}</p>
        </Link>
      </nav>
    </main>
  );
}
