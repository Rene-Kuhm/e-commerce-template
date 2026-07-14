import { describe, expect, it } from "vitest";
import type { CartLine } from "@/types";
import { data } from "./index";
import { inMemoryAdapter, shippingForSubtotal } from "./in-memory";
import { OrderValidationError } from "./types";

const testAddress = {
  fullName: "Test Buyer",
  street: "Calle 1",
  city: "CABA",
  state: "CABA",
  postalCode: "C1000",
  country: "Argentina",
};

const line = (quantity = 1): CartLine => ({
  productId: "prod-1",
  variantId: "m",
  quantity,
});

function createOrder(lines: CartLine[], currency: "ARS" | "USD" = "ARS") {
  return data.orders.create({
    cart: {
      id: "cart-adapter-test",
      lines,
      currency,
      updatedAt: "2026-07-14T00:00:00.000Z",
    },
    shippingAddress: testAddress,
    billingAddress: testAddress,
  });
}

describe("inMemoryAdapter.products", () => {
  it("lists products with default pagination", async () => {
    const page = await inMemoryAdapter.products.list();
    expect(page.items.length).toBeGreaterThan(0);
    expect(page.items.length).toBeLessThanOrEqual(page.pageSize);
    expect(page.page).toBe(1);
    expect(page.pageSize).toBe(12);
    expect(page.total).toBeGreaterThanOrEqual(page.items.length);
  });

  it("paginates products", async () => {
    const page1 = await inMemoryAdapter.products.list({ page: 1, pageSize: 3 });
    const page2 = await inMemoryAdapter.products.list({ page: 2, pageSize: 3 });
    expect(page1.items).toHaveLength(3);
    expect(page2.items.length).toBeGreaterThan(0);
    expect(page1.items[0]?.id).not.toBe(page2.items[0]?.id);
  });

  it("filters by category", async () => {
    const apparel = await inMemoryAdapter.products.list({
      category: "apparel",
      pageSize: 100,
    });
    expect(apparel.items.length).toBeGreaterThan(0);
    for (const p of apparel.items) {
      expect(p.category).toBe("apparel");
    }
  });

  it("filters by query across name, short description, and tags", async () => {
    const result = await inMemoryAdapter.products.list({
      query: "algodon",
      pageSize: 100,
    });
    expect(result.items.length).toBeGreaterThan(0);
    for (const p of result.items) {
      const haystack = [
        p.name["es-AR"],
        p.name["en-US"],
        p.shortDescription["es-AR"],
        p.shortDescription["en-US"],
        p.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      expect(haystack).toContain("algodon");
    }
  });

  it("sorts by price ascending", async () => {
    const result = await inMemoryAdapter.products.list({
      sort: "price-asc",
      pageSize: 100,
    });
    const prices = result.items.map((p) => p.price.amount);
    for (let i = 1; i < prices.length; i++) {
      const a = prices[i - 1] ?? 0;
      const b = prices[i] ?? 0;
      expect(b).toBeGreaterThanOrEqual(a);
    }
  });

  it("gets a product by slug", async () => {
    const p = await inMemoryAdapter.products.getBySlug("remera-algodon-organico");
    expect(p).not.toBeNull();
    expect(p?.category).toBe("apparel");
  });

  it("returns null for an unknown slug", async () => {
    const p = await inMemoryAdapter.products.getBySlug("does-not-exist");
    expect(p).toBeNull();
  });

  it("returns featured products", async () => {
    const featured = await inMemoryAdapter.products.getFeatured(3);
    expect(featured.length).toBeLessThanOrEqual(3);
    for (const p of featured) {
      expect(p.featured).toBe(true);
    }
  });

  it("returns related products from the same category, excluding self", async () => {
    const me = await inMemoryAdapter.products.getBySlug(
      "remera-algodon-organico"
    );
    expect(me).not.toBeNull();
    const related = await inMemoryAdapter.products.getRelated(me!.id, 3);
    for (const p of related) {
      expect(p.id).not.toBe(me!.id);
      expect(p.category).toBe("apparel");
    }
  });

  it("lists categories", async () => {
    const cats = await inMemoryAdapter.products.getCategories();
    const slugs = cats.map((c) => c.slug).sort();
    expect(slugs).toEqual(["accessories", "apparel", "beauty", "home"]);
  });
});

describe("inMemoryAdapter.carts", () => {
  it("creates a cart, adds a line, and reads it back", async () => {
    const cart = await inMemoryAdapter.carts.create("ARS");
    const updated = await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-1",
      variantId: "m",
      quantity: 2,
    });
    expect(updated.lines).toHaveLength(1);
    expect(updated.lines[0]?.quantity).toBe(2);

    const reloaded = await inMemoryAdapter.carts.get(cart.id);
    expect(reloaded?.lines[0]?.quantity).toBe(2);
  });

  it("merges quantities when adding the same product variant twice", async () => {
    const cart = await inMemoryAdapter.carts.create("ARS");
    await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-1",
      variantId: "m",
      quantity: 1,
    });
    const updated = await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-1",
      variantId: "m",
      quantity: 2,
    });
    expect(updated.lines).toHaveLength(1);
    expect(updated.lines[0]?.quantity).toBe(3);
  });

  it("keeps reused variant IDs independent between products", async () => {
    const cart = await inMemoryAdapter.carts.create("ARS");
    await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-6",
      variantId: "negro",
      quantity: 1,
    });
    const added = await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-7",
      variantId: "negro",
      quantity: 2,
    });

    expect(added.lines).toEqual([
      expect.objectContaining({ productId: "prod-6", quantity: 1 }),
      expect.objectContaining({ productId: "prod-7", quantity: 2 }),
    ]);

    const updated = await inMemoryAdapter.carts.updateLine(
      cart.id,
      { productId: "prod-6", variantId: "negro" },
      3
    );
    expect(updated.lines).toEqual([
      expect.objectContaining({ productId: "prod-6", quantity: 3 }),
      expect.objectContaining({ productId: "prod-7", quantity: 2 }),
    ]);

    const remaining = await inMemoryAdapter.carts.removeLine(cart.id, {
      productId: "prod-7",
      variantId: "negro",
    });
    expect(remaining.lines).toEqual([
      expect.objectContaining({ productId: "prod-6", quantity: 3 }),
    ]);
  });

  it("updates and removes lines", async () => {
    const cart = await inMemoryAdapter.carts.create("ARS");
    await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-1",
      variantId: "m",
      quantity: 1,
    });
    const key = { productId: "prod-1", variantId: "m" };
    const updated = await inMemoryAdapter.carts.updateLine(cart.id, key, 5);
    expect(updated.lines[0]?.quantity).toBe(5);

    const cleared = await inMemoryAdapter.carts.removeLine(cart.id, key);
    expect(cleared.lines).toHaveLength(0);
  });
});

describe("inMemoryAdapter.orders", () => {
  it("rejects an empty cart", async () => {
    const cart = await inMemoryAdapter.carts.create("ARS");
    const address = {
      fullName: "Test Buyer",
      street: "Calle 1",
      city: "CABA",
      state: "CABA",
      postalCode: "C1000",
      country: "Argentina",
    };

    await expect(
      inMemoryAdapter.orders.create({
        cart,
        shippingAddress: address,
        billingAddress: address,
      })
    ).rejects.toBeInstanceOf(OrderValidationError);
  });

  it.each<[string, CartLine[], string]>([
    ["duplicate lines", [line(), line()], "Duplicate cart line"],
    ["zero quantity", [line(0)], "Invalid quantity"],
    ["fractional quantity", [line(1.5)], "Invalid quantity"],
    ["quantity above stock", [line(9)], "Insufficient stock"],
  ])("rejects %s through the data adapter", async (_case, lines, message) => {
    await expect(createOrder(lines)).rejects.toMatchObject({
      name: "OrderValidationError",
      message,
    });
  });

  it.each([
    [49_999, 3_500],
    [50_000, 0],
    [50_001, 0],
  ])("charges shipping for an ARS %s subtotal", (subtotal, expected) => {
    expect(shippingForSubtotal(subtotal)).toBe(expected);
  });

  it("creates an order with computed totals", async () => {
    const cart = await inMemoryAdapter.carts.create("ARS");
    await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-1",
      variantId: "m",
      quantity: 1,
    });
    const order = await inMemoryAdapter.orders.create({
      cart,
      shippingAddress: {
        fullName: "Test",
        street: "Calle 1",
        city: "CABA",
        state: "CABA",
        postalCode: "C1000",
        country: "Argentina",
      },
      billingAddress: {
        fullName: "Test",
        street: "Calle 1",
        city: "CABA",
        state: "CABA",
        postalCode: "C1000",
        country: "Argentina",
      },
    });
    expect(order.totals.subtotal.amount).toBeGreaterThan(0);
    expect(order.totals.tax.amount).toBeGreaterThan(0);
    expect(order.totals.total.amount).toBe(
      order.totals.subtotal.amount +
        order.totals.shipping.amount +
        order.totals.tax.amount
    );
  });

  it("rebuilds a hostile USD line from its ARS catalog price override", async () => {
    const product = await data.products.getById("prod-7");
    if (!product) throw new Error("Missing product fixture");
    const variant = product.variants.find((item) => item.id === "negro");
    if (!variant) throw new Error("Missing variant fixture");
    const previousOverride = variant.priceOverride;
    variant.priceOverride = { amount: 12_345, currency: "ARS" };

    try {
      const order = await createOrder(
        [
          {
            productId: product.id,
            variantId: variant.id,
            quantity: 1,
            productSnapshot: {
              name: { "es-AR": "Hostile", "en-US": "Hostile" },
              slug: "hostile",
              image: "/hostile.jpg",
              priceArs: 1,
              variantLabel: "Hostile",
            },
          },
        ],
        "USD"
      );

      expect(order.totals.subtotal.amount).toBe(12_345);
      expect(
        Object.values(order.totals).every(({ currency }) => currency === "ARS")
      ).toBe(true);
      expect(order.lines[0]?.productSnapshot).toEqual({
        name: product.name,
        slug: product.slug,
        image: product.images[0] ?? "",
        priceArs: 12_345,
        variantLabel: variant.label,
      });
    } finally {
      if (previousOverride) variant.priceOverride = previousOverride;
      else delete variant.priceOverride;
    }
  });
});
