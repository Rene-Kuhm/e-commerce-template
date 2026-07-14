# Payments

> Filled in during the `feat/payments-stripe` and `feat/payments-mercadopago` branches. Stub.

## Providers

- `stripe` (default, test mode in the demo)
- `mercadopago` (LatAm alternative)

## Contract

`lib/payments/` exposes a `PaymentProvider` interface. Pages and server actions
go through the interface; the concrete provider is selected by an env var.

## Swap

```bash
# switch to Mercado Pago
PAYMENT_PROVIDER=mercadopago
```

No code changes required. The interface guarantees the call sites stay the
same. (Provider-specific webhooks still need to be configured per env.)
