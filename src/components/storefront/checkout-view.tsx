"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "./cart-provider";
import { placeOrder } from "@/app/actions/orders";
import { cartLineRenderKey } from "@/lib/cart/identity";
import { formatPriceInActive } from "@/lib/currency";
import type { Currency, Locale, OrderAddress } from "@/types";
import type { PaymentMethod } from "@/lib/payments/types";

interface CheckoutViewProps {
  locale: Locale;
  currency: Currency;
  labels: {
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    next: string;
    back: string;
    placeOrder: string;
    shippingAddress: string;
    billingAddress: string;
    sameAsShipping: string;
    paymentMethod: string;
    card: string;
    mercadopago: string;
    orderSummary: string;
    fullName: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
    email: string;
    name: string;
    subtotal: string;
    shipping: string;
    tax: string;
    total: string;
  };
}

const FREE_SHIPPING_THRESHOLD_ARS = 50000;
const FLAT_SHIPPING_ARS = 3500;
const TAX_RATE = 0.21;

const EMPTY_ADDRESS: OrderAddress = {
  fullName: "",
  street: "",
  city: "",
  state: "",
  postalCode: "",
  country: "Argentina",
  phone: "",
};

export function CheckoutView({ locale, currency, labels }: CheckoutViewProps) {
  const router = useRouter();
  const { cart, isReady, clear } = useCart();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [shipping, setShipping] =
    React.useState<OrderAddress>(EMPTY_ADDRESS);
  const [billing, setBilling] =
    React.useState<OrderAddress>(EMPTY_ADDRESS);
  const [sameAsShipping, setSameAsShipping] = React.useState(true);
  const [paymentMethod, setPaymentMethod] =
    React.useState<PaymentMethod>("card");
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const subtotalArs =
    cart?.lines.reduce((acc, l) => {
      const price = l.productSnapshot?.priceArs ?? 0;
      return acc + price * l.quantity;
    }, 0) ?? 0;
  const shippingArs =
    subtotalArs >= FREE_SHIPPING_THRESHOLD_ARS ? 0 : FLAT_SHIPPING_ARS;
  const taxArs = Math.round(subtotalArs * TAX_RATE);
  const totalArs = subtotalArs + shippingArs + taxArs;

  const onPlaceOrder = async () => {
    if (!cart) return;
    setSubmitting(true);
    setError(null);
    try {
      const result = await placeOrder({
        cart: {
          id: cart.id,
          lines: cart.lines,
          currency: cart.currency,
        },
        shippingAddress: { ...shipping, fullName: name || shipping.fullName },
        billingAddress: sameAsShipping
          ? { ...shipping, fullName: name || shipping.fullName }
          : billing,
        paymentMethod,
        buyerEmail: email,
        buyerName: name,
      });
      if (!result.ok || !result.orderId) {
        setError(result.error ?? "Order failed");
        return;
      }
      clear();
      router.push(`/${locale}/checkout/confirmation?orderId=${result.orderId}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isReady) {
    return <p className="text-[color:var(--color-muted-foreground)]">…</p>;
  }

  if (!cart || cart.lines.length === 0) {
    return (
      <p className="rounded-[var(--radius-lg)] border p-12 text-center text-[color:var(--color-muted-foreground)]">
        {labels.back} <a href={`/${locale}/cart`} className="underline">←</a>
      </p>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_22rem]">
      <section>
        <ol className="mb-6 flex items-center gap-2 text-sm">
          {([1, 2, 3] as const).map((n) => (
            <li
              key={n}
              className={[
                "flex items-center gap-2",
                n === step ? "font-semibold" : "text-[color:var(--color-muted-foreground)]",
              ].join(" ")}
            >
              <span
                className={[
                  "inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs",
                  n <= step
                    ? "bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)]"
                    : "",
                ].join(" ")}
              >
                {n}
              </span>
              {n === 1 ? labels.step1 : n === 2 ? labels.step2 : labels.step3}
            </li>
          ))}
        </ol>

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="flex flex-col gap-4"
          >
            <h2 className="text-lg font-semibold">{labels.shippingAddress}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={labels.name}>
                <Input
                  required
                  name="shipping-full-name"
                  autoComplete="shipping name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Field>
              <Field label={labels.email}>
                <Input
                  type="email"
                  required
                  name="shipping-email"
                  autoComplete="shipping email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>
              <Field label={labels.street} className="sm:col-span-2">
                <Input
                  required
                  name="shipping-street"
                  autoComplete="shipping address-line1"
                  value={shipping.street}
                  onChange={(e) =>
                    setShipping((s) => ({ ...s, street: e.target.value }))
                  }
                />
              </Field>
              <Field label={labels.city}>
                <Input
                  required
                  name="shipping-city"
                  autoComplete="shipping address-level2"
                  value={shipping.city}
                  onChange={(e) =>
                    setShipping((s) => ({ ...s, city: e.target.value }))
                  }
                />
              </Field>
              <Field label={labels.state}>
                <Input
                  required
                  name="shipping-state"
                  autoComplete="shipping address-level1"
                  value={shipping.state}
                  onChange={(e) =>
                    setShipping((s) => ({ ...s, state: e.target.value }))
                  }
                />
              </Field>
              <Field label={labels.postalCode}>
                <Input
                  required
                  name="shipping-postal-code"
                  autoComplete="shipping postal-code"
                  value={shipping.postalCode}
                  onChange={(e) =>
                    setShipping((s) => ({ ...s, postalCode: e.target.value }))
                  }
                />
              </Field>
              <Field label={labels.country}>
                <Input
                  required
                  name="shipping-country"
                  autoComplete="shipping country-name"
                  value={shipping.country}
                  onChange={(e) =>
                    setShipping((s) => ({ ...s, country: e.target.value }))
                  }
                />
              </Field>
              <Field label={labels.phone} className="sm:col-span-2">
                <Input
                  type="tel"
                  name="shipping-phone"
                  autoComplete="shipping tel"
                  value={shipping.phone ?? ""}
                  onChange={(e) =>
                    setShipping((s) => ({ ...s, phone: e.target.value }))
                  }
                />
              </Field>
            </div>
            <div className="mt-2 flex justify-between">
              <a
                href={`/${locale}/cart`}
                className="text-sm text-[color:var(--color-muted-foreground)] hover:underline"
              >
                ← {labels.back}
              </a>
              <Button type="submit">{labels.next}</Button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(3);
            }}
            className="flex flex-col gap-4"
          >
            <h2 className="text-lg font-semibold">{labels.step2}</h2>
            <p className="rounded-[var(--radius-lg)] border p-4 text-sm text-[color:var(--color-muted-foreground)]">
              Estandar — 3 a 5 dias habiles
            </p>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={sameAsShipping}
                onChange={(e) => setSameAsShipping(e.target.checked)}
              />
              {labels.sameAsShipping}
            </label>
            {!sameAsShipping && (
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label={labels.fullName} className="sm:col-span-2">
                  <Input
                    required
                    name="billing-full-name"
                    autoComplete="billing name"
                    value={billing.fullName}
                    onChange={(e) =>
                      setBilling((b) => ({ ...b, fullName: e.target.value }))
                    }
                  />
                </Field>
                <Field label={labels.street} className="sm:col-span-2">
                  <Input
                    required
                    name="billing-street"
                    autoComplete="billing address-line1"
                    value={billing.street}
                    onChange={(e) =>
                      setBilling((b) => ({ ...b, street: e.target.value }))
                    }
                  />
                </Field>
                <Field label={labels.city}>
                  <Input
                    required
                    name="billing-city"
                    autoComplete="billing address-level2"
                    value={billing.city}
                    onChange={(e) =>
                      setBilling((b) => ({ ...b, city: e.target.value }))
                    }
                  />
                </Field>
                <Field label={labels.state}>
                  <Input
                    required
                    name="billing-state"
                    autoComplete="billing address-level1"
                    value={billing.state}
                    onChange={(e) =>
                      setBilling((b) => ({ ...b, state: e.target.value }))
                    }
                  />
                </Field>
                <Field label={labels.postalCode}>
                  <Input
                    required
                    name="billing-postal-code"
                    autoComplete="billing postal-code"
                    value={billing.postalCode}
                    onChange={(e) =>
                      setBilling((b) => ({ ...b, postalCode: e.target.value }))
                    }
                  />
                </Field>
                <Field label={labels.country}>
                  <Input
                    required
                    name="billing-country"
                    autoComplete="billing country-name"
                    value={billing.country}
                    onChange={(e) =>
                      setBilling((b) => ({ ...b, country: e.target.value }))
                    }
                  />
                </Field>
              </div>
            )}
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-sm text-[color:var(--color-muted-foreground)] hover:underline"
              >
                ← {labels.back}
              </button>
              <Button type="submit">{labels.next}</Button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">{labels.paymentMethod}</h2>
            <fieldset className="flex flex-col gap-2">
              {(
                [
                  { value: "card" as const, label: labels.card },
                  { value: "mercadopago" as const, label: labels.mercadopago },
                ]
              ).map((opt) => (
                <label
                  key={opt.value}
                  className={[
                    "flex cursor-pointer items-center gap-3 rounded-[var(--radius)] border p-4",
                    paymentMethod === opt.value
                      ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)]/5"
                      : "",
                  ].join(" ")}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={paymentMethod === opt.value}
                    onChange={() => setPaymentMethod(opt.value)}
                  />
                  <span className="text-sm font-medium">{opt.label}</span>
                </label>
              ))}
            </fieldset>
            {error && (
              <p
                role="alert"
                className="rounded-[var(--radius)] border border-[color:var(--color-destructive)] bg-[color:var(--color-destructive)]/5 p-3 text-sm"
              >
                {error}
              </p>
            )}
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-sm text-[color:var(--color-muted-foreground)] hover:underline"
              >
                ← {labels.back}
              </button>
              <Button
                onClick={onPlaceOrder}
                disabled={submitting}
                size="lg"
              >
                {submitting ? "…" : labels.placeOrder}
              </Button>
            </div>
          </div>
        )}
      </section>

      <aside
        aria-label="checkout-summary"
        className="flex h-fit flex-col gap-3 rounded-[var(--radius-lg)] border p-5 text-sm"
      >
        <h2 className="text-base font-semibold">{labels.orderSummary}</h2>
        <ul className="divide-y">
          {cart.lines.map((line) => {
            const price = line.productSnapshot?.priceArs ?? 0;
            return (
              <li
                key={cartLineRenderKey(line)}
                className="flex items-center gap-3 py-2"
              >
                <div
                  className="h-12 w-12 flex-shrink-0 rounded-[var(--radius)] bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${line.productSnapshot?.image})`,
                  }}
                />
                <div className="flex-1">
                  <p className="line-clamp-1 font-medium">
                    {line.productSnapshot?.name[locale]}
                  </p>
                  <p className="text-xs text-[color:var(--color-muted-foreground)]">
                    {line.quantity} ×{" "}
                    {formatPriceInActive(price, currency, locale)}
                  </p>
                </div>
                <span className="font-semibold">
                  {formatPriceInActive(price * line.quantity, currency, locale)}
                </span>
              </li>
            );
          })}
        </ul>
        <dl className="space-y-1 border-t pt-3">
          <Row label={labels.subtotal} value={formatPriceInActive(subtotalArs, currency, locale)} />
          <Row
            label={labels.shipping}
            value={shippingArs === 0 ? "—" : formatPriceInActive(shippingArs, currency, locale)}
          />
          <Row label={labels.tax} value={formatPriceInActive(taxArs, currency, locale)} />
          <Row
            label={labels.total}
            value={formatPriceInActive(totalArs, currency, locale)}
            bold
          />
        </dl>
      </aside>
    </div>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={["flex flex-col gap-1.5", className ?? ""].join(" ")}>
      <span className="text-xs font-medium text-[color:var(--color-muted-foreground)]">
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={["flex justify-between", bold ? "border-t pt-1 text-base font-semibold" : ""].join(" ")}>
      <dt className="text-[color:var(--color-muted-foreground)]">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
