import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations, type MessageKey } from "@/lib/i18n/get-translations";
import { getCurrentUser } from "@/lib/auth/server";
import { data } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { formatPriceInActive } from "@/lib/currency";
import { getActiveCurrency } from "@/lib/currency/server";
import type { Locale, OrderStatus } from "@/types";

const STATUS_KEY: Record<OrderStatus, MessageKey> = {
  pending: "account.orderStatusPending",
  paid: "account.orderStatusPaid",
  shipped: "account.orderStatusShipped",
  delivered: "account.orderStatusDelivered",
  cancelled: "account.orderStatusCancelled",
};

export default async function OrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  const user = await getCurrentUser();
  const currency = await getActiveCurrency();
  const orders = user ? await data.orders.list(user.id) : [];

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        {t("account.orders")}
      </h1>
      {orders.length === 0 ? (
        <p className="mt-6 text-[color:var(--color-muted-foreground)]">
          {t("account.noOrders")}
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {orders.map((o) => (
            <li
              key={o.id}
              className="flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-4"
            >
              <div>
                <p className="font-mono text-xs text-[color:var(--color-muted-foreground)]">
                  {o.id}
                </p>
                <p className="text-sm">
                  {new Date(o.createdAt).toLocaleDateString(locale)}
                </p>
              </div>
              <Badge variant={o.status === "cancelled" ? "muted" : "success"}>
                {t(STATUS_KEY[o.status])}
              </Badge>
              <span className="font-semibold">
                {formatPriceInActive(o.totals.total.amount, currency, locale)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
