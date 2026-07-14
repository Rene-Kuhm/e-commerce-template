import { describe, expect, it } from "vitest";
import { inMemoryAdapter } from "./in-memory";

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

  it("merges quantities when adding the same variant twice", async () => {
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

  it("updates and removes lines", async () => {
    const cart = await inMemoryAdapter.carts.create("ARS");
    await inMemoryAdapter.carts.addLine(cart.id, {
      productId: "prod-1",
      variantId: "m",
      quantity: 1,
    });
    const updated = await inMemoryAdapter.carts.updateLine(cart.id, "m", 5);
    expect(updated.lines[0]?.quantity).toBe(5);

    const cleared = await inMemoryAdapter.carts.removeLine(cart.id, "m");
    expect(cleared.lines).toHaveLength(0);
  });
});

describe("inMemoryAdapter.orders", () => {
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
});
