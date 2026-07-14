import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getTranslations } from "@/lib/i18n/get-translations";
import { getCurrentUser } from "@/lib/auth/server";
import type { Locale } from "@/types";

export default async function AddressesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations(locale);
  const user = await getCurrentUser();

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        {t("account.addresses")}
      </h1>
      {user && user.addresses.length > 0 ? (
        <ul className="mt-6 space-y-3">
          {user.addresses.map((a, i) => (
            <li
              key={i}
              className="rounded-[var(--radius-lg)] border p-4 text-sm"
            >
              <p className="font-medium">{a.fullName}</p>
              <p className="text-[color:var(--color-muted-foreground)]">
                {a.street}, {a.city}, {a.state} {a.postalCode}, {a.country}
              </p>
              {a.phone ? (
                <p className="text-[color:var(--color-muted-foreground)]">
                  {a.phone}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-[color:var(--color-muted-foreground)]">
          —
        </p>
      )}
    </main>
  );
}
