import { expect, test, type Page } from "@playwright/test";

const runtimeErrors = new WeakMap<Page, string[]>();
const backpack = {
  name: "Mochila urbana 22L",
  slug: "mochila-urbana-22l",
};
const tote = {
  name: "Cartera tote de lona",
  slug: "cartera-tote-lona",
};

async function addBlackProduct(page: Page, product: typeof backpack) {
  await page.goto(`/es-AR/products/${product.slug}`);
  await expect(
    page.getByRole("heading", { level: 1, name: product.name, exact: true }),
  ).toBeVisible();

  const blackVariant = page.getByRole("radio", {
    name: "Negro",
    exact: true,
  });
  await blackVariant.click();
  await expect(blackVariant).toHaveAttribute("aria-checked", "true");
  await page
    .getByRole("button", { name: "Agregar al carrito", exact: true })
    .click();
}

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  runtimeErrors.set(page, errors);
  page.on("pageerror", (error) => errors.push(`page: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
});

test.afterEach(async ({ page }) => {
  expect(runtimeErrors.get(page) ?? []).toEqual([]);
});

test("browses from the storefront to a product", async ({ page }) => {
  await page.goto("/es-AR");

  const backpackLink = page
    .getByRole("link", { name: "Mochila urbana 22L", exact: true })
    .first();
  await expect(backpackLink).toBeVisible();
  await backpackLink.click();

  await expect(page).toHaveURL(/\/es-AR\/products\/mochila-urbana-22l$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Mochila urbana 22L",
      exact: true,
    }),
  ).toBeVisible();
});

test("search returns a relevant product", async ({ page }) => {
  await page.goto("/es-AR");

  const search = page
    .getByRole("banner")
    .getByRole("searchbox", { name: "Buscar productos…" });
  await search.fill("mochila");
  await search.press("Enter");

  await expect(page).toHaveURL(/\/es-AR\/search\?q=mochila$/);
  await expect(
    page.getByRole("link", { name: "Mochila urbana 22L", exact: true }).first(),
  ).toBeVisible();
});

test("keeps shared black variants as independent cart lines", async ({
  page,
}) => {
  await addBlackProduct(page, backpack);
  await page.getByRole("link", { name: "Carrito", exact: true }).click();
  await expect(
    page.getByRole("link", { name: backpack.name, exact: true }),
  ).toBeVisible();

  await addBlackProduct(page, tote);
  await page.getByRole("link", { name: "Carrito", exact: true }).click();

  const cartLines = page.getByRole("region", { name: "cart-lines" });
  const lines = cartLines.getByRole("listitem");
  const backpackLine = lines.filter({
    has: page.getByRole("link", { name: backpack.name, exact: true }),
  });
  const toteLine = lines.filter({
    has: page.getByRole("link", { name: tote.name, exact: true }),
  });

  await expect(lines).toHaveCount(2);
  await expect(backpackLine).toBeVisible();
  await expect(toteLine).toBeVisible();
  await expect(cartLines.getByText("Negro", { exact: true })).toHaveCount(2);

  await toteLine.getByRole("button", { name: "Quitar", exact: true }).click();
  await expect(lines).toHaveCount(1);
  await expect(backpackLine).toBeVisible();
});

test("completes the demo checkout and shows confirmation", async ({ page }) => {
  await addBlackProduct(page, tote);
  await page.getByRole("link", { name: "Carrito", exact: true }).click();
  await page.getByRole("link", { name: "Ir a checkout", exact: true }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Checkout", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("textbox", { name: "Nombre", exact: true })
    .fill("Ana Demo");
  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill("ana@example.com");
  await page
    .getByRole("textbox", { name: "Calle y numero", exact: true })
    .fill("Av. Corrientes 1234");
  await page.getByRole("textbox", { name: "Ciudad", exact: true }).fill("CABA");
  await page
    .getByRole("textbox", { name: "Provincia", exact: true })
    .fill("Buenos Aires");
  await page
    .getByRole("textbox", { name: "Codigo postal", exact: true })
    .fill("C1043");
  await page
    .getByRole("textbox", { name: "Pais", exact: true })
    .fill("Argentina");
  await page
    .getByRole("textbox", { name: "Telefono", exact: true })
    .fill("+54 11 5555 0101");

  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Envio", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("checkbox", { name: "Igual a la de envio", exact: true }),
  ).toBeChecked();
  await page.getByRole("button", { name: "Continuar", exact: true }).click();

  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Metodo de pago",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("radio", { name: "Tarjeta", exact: true }),
  ).toBeChecked();
  await page
    .getByRole("button", { name: "Confirmar pedido", exact: true })
    .click();

  await expect(page).toHaveURL(
    /\/es-AR\/checkout\/confirmation\?orderId=order-/,
  );
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Listo, tu pedido esta en marcha",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Numero de pedido:", { exact: true }),
  ).toBeVisible();
});
