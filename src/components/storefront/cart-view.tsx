"use client";

import Link from "next/link";
import * as React from "react";
import { useCart } from "./cart-provider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cartLineRenderKey } from "@/lib/cart/identity";
import { formatPriceInActive } from "@/lib/currency";
import type { Currency, Locale } from "@/types";

interface CartViewProps {
  locale: Locale;
  currency: Currency;
  labels: {
    title: string;
    empty: string;
    emptyCta: string;
    subtotal: string;
    shipping: string;
    tax: string;
    total: string;
    checkout: string;
    remove: string;
    quantity: string;
    freeShippingNote: string;
    freeShippingProgress: string;
  };
}

const FREE_SHIPPING_THRESHOLD_ARS = 50000;
const FLAT_SHIPPING_ARS = 3500;
const TAX_RATE = 0.21;

export function CartView({ locale, currency, labels }: CartViewProps) {
  const { cart, isReady, updateLine, removeLine } = useCart();

  if (!isReady) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!cart || cart.lines.length === 0) {
    return (
      <div className="rounded-[var(--radius-lg)] border p-12 text-center">
        <p className="text-[color:var(--color-muted-foreground)]">
          {labels.empty}
        </p>
        <Link
          href={`/${locale}/categories/apparel`}
          className="mt-4 inline-flex rounded-[var(--radius)] bg-[color:var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[color:var(--color-primary-foreground)] hover:opacity-90"
        >
          {labels.emptyCta}
        </Link>
      </div>
    );
  }

  const subtotalArs = cart.lines.reduce((acc, l) => {
    const price = l.productSnapshot?.priceArs ?? 0;
    return acc + price * l.quantity;
  }, 0);
  const shippingArs = subtotalArs > FREE_SHIPPING_THRESHOLD_ARS ? 0 : FLAT_SHIPPING_ARS;
  const taxArs = Math.round(subtotalArs * TAX_RATE);
  const totalArs = subtotalArs + shippingArs + taxArs;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_ARS - subtotalArs);

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_22rem]">
      <section aria-label="cart-lines">
        <ul className="divide-y rounded-[var(--radius-lg)] border">
          {cart.lines.map((line) => {
            const price = line.productSnapshot?.priceArs ?? 0;
            const name = line.productSnapshot?.name[locale] ?? "";
            return (
              <li
                key={cartLineRenderKey(line)}
                className="flex gap-4 p-4"
              >
                <div
                  className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-[var(--radius)] bg-[color:var(--color-muted)] bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${line.productSnapshot?.image})`,
                  }}
                  role="img"
                  aria-label={name}
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <Link
                      href={`/${locale}/products/${
                        line.productSnapshot?.slug ?? ""
                      }`}
                      className="font-medium hover:underline"
                    >
                      {name}
                    </Link>
                    <span className="font-semibold">
                      {formatPriceInActive(price * line.quantity, currency, locale)}
                    </span>
                  </div>
                  <p className="text-sm text-[color:var(--color-muted-foreground)]">
                    {line.productSnapshot?.variantLabel}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center rounded-[var(--radius)] border">
                      <button
                        type="button"
                        aria-label="-"
                        onClick={() =>
                          updateLine(line, line.quantity - 1)
                        }
                        className="h-8 w-8 hover:bg-[color:var(--color-muted)]"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="+"
                        onClick={() =>
                          updateLine(line, line.quantity + 1)
                        }
                        className="h-8 w-8 hover:bg-[color:var(--color-muted)]"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(line)}
                      className="text-xs text-[color:var(--color-muted-foreground)] underline-offset-2 hover:underline"
                    >
                      {labels.remove}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <aside
        aria-label="cart-summary"
        className="flex h-fit flex-col gap-4 rounded-[var(--radius-lg)] border p-5"
      >
        <h2 className="text-base font-semibold">{labels.title}</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-[color:var(--color-muted-foreground)]">
              {labels.subtotal}
            </dt>
            <dd>{formatPriceInActive(subtotalArs, currency, locale)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[color:var(--color-muted-foreground)]">
              {labels.shipping}
            </dt>
            <dd>
              {shippingArs === 0
                ? "—"
                : formatPriceInActive(shippingArs, currency, locale)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[color:var(--color-muted-foreground)]">
              {labels.tax}
            </dt>
            <dd>{formatPriceInActive(taxArs, currency, locale)}</dd>
          </div>
          <div className="flex justify-between border-t pt-2 text-base font-semibold">
            <dt>{labels.total}</dt>
            <dd>{formatPriceInActive(totalArs, currency, locale)}</dd>
          </div>
        </dl>
        {remaining > 0 ? (
          <p className="text-xs text-[color:var(--color-muted-foreground)]">
            {labels.freeShippingProgress.replace(
              "{amount}",
              formatPriceInActive(remaining, currency, locale)
            )}
          </p>
        ) : (
          <p className="text-xs text-emerald-700 dark:text-emerald-400">
            {labels.freeShippingNote}
          </p>
        )}
        <Link href={`/${locale}/checkout`} className="mt-2">
          <Button className="w-full" size="lg">
            {labels.checkout}
          </Button>
        </Link>
      </aside>
    </div>
  );
}
