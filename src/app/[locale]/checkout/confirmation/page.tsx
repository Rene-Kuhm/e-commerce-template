import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { data } from "@/lib/data";
import Link from "next/link";
import type { Locale } from "@/types";

export default async function ConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { locale: raw } = await params;
  const { orderId } = await searchParams;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);

  if (!orderId) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("confirmation.title")}
        </h1>
      </main>
    );
  }

  const order = await data.orders.get(orderId);

  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
        ✓
      </span>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        {t("confirmation.title")}
      </h1>
      <p className="mt-3 text-[color:var(--color-muted-foreground)]">
        {t("confirmation.subtitle")}
      </p>
      {order && (
        <p className="mt-6 text-sm">
          <span className="text-[color:var(--color-muted-foreground)]">
            {t("confirmation.orderNumber")}:{" "}
          </span>
          <code className="rounded bg-[color:var(--color-muted)] px-2 py-1 font-mono text-xs">
            {order.id}
          </code>
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href={`/${locale}`}
          className="rounded-[var(--radius)] bg-[color:var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[color:var(--color-primary-foreground)] hover:opacity-90"
        >
          {t("confirmation.continueShopping")}
        </Link>
        <Link
          href={`/${locale}/account/orders`}
          className="rounded-[var(--radius)] border px-5 py-2.5 text-sm font-medium hover:bg-[color:var(--color-muted)]"
        >
          {t("confirmation.viewOrders")}
        </Link>
      </div>
    </main>
  );
}
