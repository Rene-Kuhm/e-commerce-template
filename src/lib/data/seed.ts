/**
 * Demo seed data for the in-memory data adapter.
 *
 * This is template-only data. Replace with a real catalog import (CSV, Medusa
 * seed, Sanity, etc.) before going to production. Do not present any of the
 * certifications, brands, or sustainability numbers as audited facts.
 */

import type { Category, Product } from "@/types";

// Stable, dependency-free placeholder images. Swap with real CDN paths.
const img = (seed: string, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const seedCategories: Category[] = [
  {
    id: "cat-apparel",
    slug: "apparel",
    name: {
      "es-AR": "Indumentaria",
      "en-US": "Apparel",
    },
    description: {
      "es-AR": "Prendas para todos los días, en algodon orgánico y lino.",
      "en-US": "Everyday pieces in organic cotton and linen.",
    },
    image: img("cat-apparel", 1200, 800),
  },
  {
    id: "cat-accessories",
    slug: "accessories",
    name: {
      "es-AR": "Accesorios",
      "en-US": "Accessories",
    },
    description: {
      "es-AR": "Mochilas, carteras y objetos de uso cotidiano.",
      "en-US": "Backpacks, bags and everyday carry.",
    },
    image: img("cat-accessories", 1200, 800),
  },
  {
    id: "cat-home",
    slug: "home",
    name: {
      "es-AR": "Hogar",
      "en-US": "Home",
    },
    description: {
      "es-AR": "Mate, cerámica y deco para tu espacio.",
      "en-US": "Yerba mate, ceramics and home decor.",
    },
    image: img("cat-home", 1200, 800),
  },
  {
    id: "cat-beauty",
    slug: "beauty",
    name: {
      "es-AR": "Belleza",
      "en-US": "Beauty",
    },
    description: {
      "es-AR": "Cuidado personal, fragancias y skincare natural.",
      "en-US": "Personal care, fragrance and natural skincare.",
    },
    image: img("cat-beauty", 1200, 800),
  },
];

interface SeedProduct {
  slug: string;
  category: Product["category"];
  nameEs: string;
  nameEn: string;
  shortEs: string;
  shortEn: string;
  longEs: string;
  longEn: string;
  priceArs: number;
  variants: { id: string; label: string; swatch?: string; stock: number }[];
  sustainability: Product["sustainability"];
  tags: string[];
  featured: boolean;
}

const seedProductsRaw: SeedProduct[] = [
  // Apparel
  {
    slug: "remera-algodon-organico",
    category: "apparel",
    nameEs: "Remera de algodon organico",
    nameEn: "Organic cotton tee",
    shortEs: "Remera basica en algodon 100% organico, tinte natural.",
    shortEn: "Basic tee in 100% organic cotton, natural dye.",
    longEs:
      "Remera de algodon organico peinado, 200g. Costuras reforzadas, cuello redondo, terminacion en bastilla. Lavable a maquina.",
    longEn:
      "200g combed organic cotton tee. Reinforced seams, crew neck, hemmed finish. Machine washable.",
    priceArs: 18900,
    variants: [
      { id: "s", label: "S", stock: 12 },
      { id: "m", label: "M", stock: 8 },
      { id: "l", label: "L", stock: 5 },
      { id: "xl", label: "XL", stock: 0 },
    ],
    sustainability: {
      co2eKg: 2,
      materials: ["Algodon organico 100%"],
      origin: "Argentina",
      score: 4,
    },
    tags: ["algodon", "basico", "unisex"],
    featured: true,
  },
  {
    slug: "jean-slim-reciclado",
    category: "apparel",
    nameEs: "Jean slim reciclado",
    nameEn: "Recycled slim jeans",
    shortEs: "Jean elastizado, 40% denim reciclado.",
    shortEn: "Stretch jeans, 40% recycled denim.",
    longEs:
      "Jean slim fit con 2% elastano, lavado indigo. Confección local, denim reciclado post-consumo.",
    longEn:
      "Slim fit jeans with 2% elastane, indigo wash. Locally made, post-consumer recycled denim.",
    priceArs: 45900,
    variants: [
      { id: "38", label: "38", stock: 6 },
      { id: "40", label: "40", stock: 9 },
      { id: "42", label: "42", stock: 4 },
      { id: "44", label: "44", stock: 2 },
    ],
    sustainability: {
      co2eKg: 8,
      materials: ["Algodon 58%", "Denim reciclado 40%", "Elastano 2%"],
      origin: "Argentina",
      score: 4,
    },
    tags: ["denim", "slim"],
    featured: true,
  },
  {
    slug: "vestido-lino-verano",
    category: "apparel",
    nameEs: "Vestido de lino verano",
    nameEn: "Summer linen dress",
    shortEs: "Vestido holgado en lino, ideal para climas calidos.",
    shortEn: "Loose-fit linen dress, ideal for warm weather.",
    longEs:
      "Lino 100% europeo, tinturado en pequenas tandas. Corte A, manga corta, largo midi.",
    longEn:
      "100% European linen, small-batch dyed. A-line, short sleeve, midi length.",
    priceArs: 62000,
    variants: [
      { id: "xs", label: "XS", stock: 3 },
      { id: "s", label: "S", stock: 6 },
      { id: "m", label: "M", stock: 6 },
      { id: "l", label: "L", stock: 0 },
    ],
    sustainability: {
      co2eKg: 5,
      materials: ["Lino 100%"],
      origin: "Portugal",
      score: 5,
    },
    tags: ["lino", "vestido", "verano"],
    featured: true,
  },
  {
    slug: "buzo-hoodie-urbano",
    category: "apparel",
    nameEs: "Buzo hoodie urbano",
    nameEn: "Urban hoodie",
    shortEs: "Buzo con capucha, algodon peinado, bolsillo canguro.",
    shortEn: "Hoodie with kangaroo pocket, combed cotton.",
    longEs:
      "Buzo de 400g, algodon peinado 100%, capucha doble, bolsillo canguro, puños elastizados.",
    longEn:
      "400g hoodie, 100% combed cotton, double hood, kangaroo pocket, ribbed cuffs.",
    priceArs: 38500,
    variants: [
      { id: "s-negro", label: "S / Negro", swatch: "#0a0a0a", stock: 8 },
      { id: "m-negro", label: "M / Negro", swatch: "#0a0a0a", stock: 12 },
      { id: "l-negro", label: "L / Negro", swatch: "#0a0a0a", stock: 7 },
      { id: "m-gris", label: "M / Gris", swatch: "#a8a8a8", stock: 4 },
    ],
    sustainability: {
      co2eKg: 6,
      materials: ["Algodon 100%"],
      origin: "Argentina",
      score: 3,
    },
    tags: ["buzo", "invierno"],
    featured: false,
  },
  {
    slug: "camisa-lino-celeste",
    category: "apparel",
    nameEs: "Camisa de lino celeste",
    nameEn: "Sky-blue linen shirt",
    shortEs: "Camisa liviana en lino, corte regular.",
    shortEn: "Light linen shirt, regular fit.",
    longEs:
      "Camisa de lino con costuras dobles, botonadura italiana, bolsillo en el pecho. Lavable a maquina.",
    longEn:
      "Linen shirt with double seams, Italian button placket, chest pocket. Machine washable.",
    priceArs: 42000,
    variants: [
      { id: "s", label: "S", stock: 5 },
      { id: "m", label: "M", stock: 7 },
      { id: "l", label: "L", stock: 4 },
    ],
    sustainability: {
      co2eKg: 4,
      materials: ["Lino 100%"],
      origin: "Portugal",
      score: 5,
    },
    tags: ["lino", "camisa"],
    featured: false,
  },

  // Accessories
  {
    slug: "mochila-urbana-22l",
    category: "accessories",
    nameEs: "Mochila urbana 22L",
    nameEn: "Urban backpack 22L",
    shortEs: "Mochila para laptop 15\", tela reciclada.",
    shortEn: "15\" laptop backpack, recycled fabric.",
    longEs:
      "Mochila de 22 litros con compartimento acolchado para laptop, bolsillo frontal, tiras ergonómicas. Tela de botellas PET recicladas.",
    longEn:
      "22L backpack with padded laptop sleeve, front pocket, ergonomic straps. Recycled PET bottle fabric.",
    priceArs: 52000,
    variants: [
      { id: "negro", label: "Negro", swatch: "#0a0a0a", stock: 15 },
      { id: "oliva", label: "Oliva", swatch: "#5a6b3b", stock: 6 },
    ],
    sustainability: {
      co2eKg: 9,
      materials: ["PET reciclado 100%"],
      origin: "Brasil",
      score: 4,
    },
    tags: ["mochila", "urbana"],
    featured: true,
  },
  {
    slug: "cartera-tote-lona",
    category: "accessories",
    nameEs: "Cartera tote de lona",
    nameEn: "Canvas tote bag",
    shortEs: "Tote amplio, lona de algodon resistente.",
    shortEn: "Roomy tote, sturdy cotton canvas.",
    longEs:
      "Cartera tote de lona 12oz, costuras reforzadas, bolsillo interno. Sirve para el dia a dia o para la playa.",
    longEn:
      "12oz canvas tote, reinforced seams, inner pocket. Good for daily use or the beach.",
    priceArs: 14500,
    variants: [
      { id: "natural", label: "Natural", swatch: "#d4c5a9", stock: 20 },
      { id: "negro", label: "Negro", swatch: "#0a0a0a", stock: 15 },
    ],
    sustainability: {
      co2eKg: 3,
      materials: ["Algodon 100%"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["bolso", "lona"],
    featured: true,
  },
  {
    slug: "riñonera-urbana",
    category: "accessories",
    nameEs: "Riñonera urbana",
    nameEn: "Urban fanny pack",
    shortEs: "Riñonera compacta, ideal para el diario.",
    shortEn: "Compact fanny pack, ideal for daily use.",
    longEs:
      "Riñonera de 3L con correa ajustable, bolsillo principal con cierre, bolsillo trasero oculto. Material repelente al agua.",
    longEn:
      "3L fanny pack with adjustable strap, main zip pocket, hidden back pocket. Water-repellent material.",
    priceArs: 18900,
    variants: [
      { id: "negro", label: "Negro", swatch: "#0a0a0a", stock: 10 },
      { id: "verde", label: "Verde", swatch: "#3a5a40", stock: 6 },
    ],
    sustainability: {
      co2eKg: 2,
      materials: ["Nylon reciclado 80%"],
      origin: "Vietnam",
      score: 3,
    },
    tags: ["riñonera"],
    featured: false,
  },
  {
    slug: "cinturon-cuero-regenerativo",
    category: "accessories",
    nameEs: "Cinturon de cuero regenerativo",
    nameEn: "Regenerative leather belt",
    shortEs: "Cinturon clasico, cuero curtido vegetal.",
    shortEn: "Classic belt, vegetable-tanned leather.",
    longEs:
      "Cuero curtido con taninos vegetales, hebilla de laton envejecido. Largo ajustable, hecho a mano en Buenos Aires.",
    longEn:
      "Vegetable-tanned leather, antique brass buckle. Adjustable length, handcrafted in Buenos Aires.",
    priceArs: 38000,
    variants: [
      { id: "s", label: "90cm", stock: 5 },
      { id: "m", label: "100cm", stock: 7 },
      { id: "l", label: "110cm", stock: 3 },
    ],
    sustainability: {
      co2eKg: 7,
      materials: ["Cuero regenerativo 100%"],
      origin: "Argentina",
      score: 4,
    },
    tags: ["cinturon", "cuero"],
    featured: false,
  },

  // Home
  {
    slug: "mate-acero-inoxidable",
    category: "home",
    nameEs: "Mate de acero inoxidable",
    nameEn: "Stainless steel mate cup",
    shortEs: "Mate de 200ml, acero pulido, tapa con pico.",
    shortEn: "200ml mate cup, polished steel, lid with spout.",
    longEs:
      "Mate de acero inoxidable 18/8, mantiene la temperatura por mas tiempo, apto lavavajillas. Hecho en Argentina.",
    longEn:
      "18/8 stainless steel mate cup, keeps temperature longer, dishwasher safe. Made in Argentina.",
    priceArs: 12000,
    variants: [
      { id: "pulido", label: "Pulido", swatch: "#d4d4d4", stock: 25 },
      { id: "negro", label: "Negro mate", swatch: "#0a0a0a", stock: 12 },
    ],
    sustainability: {
      co2eKg: 1,
      materials: ["Acero inoxidable 100%"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["mate", "acero"],
    featured: true,
  },
  {
    slug: "termo-1l-bambu",
    category: "home",
    nameEs: "Termo 1L con tapa bambu",
    nameEn: "1L thermos with bamboo lid",
    shortEs: "Termo al vacio, tapa de bambu, 12h caliente.",
    shortEn: "Vacuum thermos, bamboo lid, 12h hot.",
    longEs:
      "Termo de doble pared al vacio, mantiene liquidos calientes por 12h o frios por 24h. Tapa de bambu, capacidad 1L.",
    longEn:
      "Double-wall vacuum thermos, keeps drinks hot for 12h or cold for 24h. Bamboo lid, 1L capacity.",
    priceArs: 32500,
    variants: [
      { id: "negro", label: "Negro", swatch: "#0a0a0a", stock: 18 },
      { id: "blanco", label: "Blanco", swatch: "#f5f5f5", stock: 9 },
    ],
    sustainability: {
      co2eKg: 3,
      materials: ["Acero 90%", "Bambu 10%"],
      origin: "China",
      score: 4,
    },
    tags: ["termo"],
    featured: true,
  },
  {
    slug: "set-mates-ceramica",
    category: "home",
    nameEs: "Set de mates de ceramica",
    nameEn: "Ceramic mate set",
    shortEs: "Set de 4 mates artesanales en ceramica.",
    shortEn: "Set of 4 handcrafted ceramic mate cups.",
    longEs:
      "Set de 4 mates pintados a mano, ceramica esmaltada, capacidad 180ml c/u. Hechos en La Plata.",
    longEn:
      "Set of 4 hand-painted mate cups, glazed ceramic, 180ml each. Made in La Plata.",
    priceArs: 22000,
    variants: [
      { id: "multicolor", label: "Multicolor", stock: 8 },
      { id: "tierra", label: "Tonos tierra", stock: 5 },
    ],
    sustainability: {
      co2eKg: 4,
      materials: ["Ceramica artesanal"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["mate", "ceramica"],
    featured: false,
  },
  {
    slug: "vela-de-soja-eucalipto",
    category: "home",
    nameEs: "Vela de soja eucalipto",
    nameEn: "Soy eucalyptus candle",
    shortEs: "Vela 100% cera de soja, aroma eucalipto.",
    shortEn: "100% soy wax candle, eucalyptus scent.",
    longEs:
      "Vela de 200g, cera de soja 100%, aceite esencial de eucalipto, mecha de algodon. 35h de duracion aproximada.",
    longEn:
      "200g candle, 100% soy wax, eucalyptus essential oil, cotton wick. About 35h burn time.",
    priceArs: 14500,
    variants: [{ id: "std", label: "200g", stock: 30 }],
    sustainability: {
      co2eKg: 2,
      materials: ["Cera de soja 100%"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["vela", "deco"],
    featured: false,
  },
  {
    slug: "manta-picnic-algodon",
    category: "home",
    nameEs: "Manta de picnic algodon",
    nameEn: "Cotton picnic blanket",
    shortEs: "Manta para picnic 180x200, reversible.",
    shortEn: "Reversible picnic blanket 180x200.",
    longEs:
      "Manta 180x200cm, algodon grueso, reverso impermeable. Viene con correa para transportarla.",
    longEn:
      "180x200cm blanket, thick cotton, waterproof backing. Comes with carry strap.",
    priceArs: 28000,
    variants: [
      { id: "rayas", label: "Rayas", stock: 7 },
      { id: "liso", label: "Liso / Beige", stock: 4 },
    ],
    sustainability: {
      co2eKg: 6,
      materials: ["Algodon 100%"],
      origin: "Argentina",
      score: 4,
    },
    tags: ["manta", "outdoor"],
    featured: false,
  },

  // Beauty
  {
    slug: "jabon-natural-calendula",
    category: "beauty",
    nameEs: "Jabon natural calendula",
    nameEn: "Calendula natural soap",
    shortEs: "Jabon artesanal, calendula y aceite de coco.",
    shortEn: "Handmade soap, calendula and coconut oil.",
    longEs:
      "Jabon frio, 120g, sin sulfatos ni parabenos. Aceite de coco, oliva y calendula. Biodegradable.",
    longEn:
      "Cold-process, 120g, sulfate and paraben free. Coconut and olive oil with calendula. Biodegradable.",
    priceArs: 6500,
    variants: [{ id: "std", label: "120g", stock: 40 }],
    sustainability: {
      co2eKg: 1,
      materials: ["Aceite de coco", "Aceite de oliva", "Calendula"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["jabon", "natural"],
    featured: true,
  },
  {
    slug: "serum-vitamina-c",
    category: "beauty",
    nameEs: "Serum vitamina C 10%",
    nameEn: "Vitamin C serum 10%",
    shortEs: "Serum facial, vitamina C estabilizada, 30ml.",
    shortEn: "Facial serum, stabilized vitamin C, 30ml.",
    longEs:
      "Serum con 10% de acido L-ascorbico estabilizado, acido hialuronico y vitamina E. Frasco de vidrio ambar con gotero.",
    longEn:
      "10% stabilized L-ascorbic acid, hyaluronic acid, vitamin E. Amber glass dropper bottle.",
    priceArs: 18500,
    variants: [{ id: "30ml", label: "30ml", stock: 22 }],
    sustainability: {
      co2eKg: 1,
      materials: ["Activos cosmeticos", "Frasco vidrio"],
      origin: "Argentina",
      score: 4,
    },
    tags: ["skincare", "rostro"],
    featured: true,
  },
  {
    slug: "shampoo-solido-romero",
    category: "beauty",
    nameEs: "Shampoo solido romero",
    nameEn: "Solid rosemary shampoo",
    shortEs: "Shampoo solido, sin sulfatos, aceite de romero.",
    shortEn: "Solid shampoo, sulfate free, rosemary oil.",
    longEs:
      "Shampoo solido 80g, equivalente a 1 botella de shampoo liquido. Aceite esencial de romero, biodegradable, sin sulfatos.",
    longEn:
      "80g solid shampoo, equivalent to 1 bottle of liquid. Rosemary essential oil, biodegradable, sulfate free.",
    priceArs: 9800,
    variants: [
      { id: "cabello-normal", label: "Cabello normal", stock: 25 },
      { id: "cabello-seco", label: "Cabello seco", stock: 12 },
    ],
    sustainability: {
      co2eKg: 0,
      materials: ["Tensioactivos vegetales", "Aceite esencial romero"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["shampoo", "solido"],
    featured: false,
  },
  {
    slug: "perfumo-ambiente-cedro",
    category: "beauty",
    nameEs: "Perfume ambiente cedro",
    nameEn: "Cedar room spray",
    shortEs: "Spray ambiental, notas de cedro y bergamota.",
    shortEn: "Room spray, cedar and bergamot notes.",
    longEs:
      "Spray ambiental 100ml, aceites esenciales de cedro, bergamota y vetiver. Sin aerosol, sin sintéticos.",
    longEn:
      "100ml room spray, cedar, bergamot and vetiver essential oils. No aerosol, no synthetics.",
    priceArs: 13500,
    variants: [{ id: "100ml", label: "100ml", stock: 18 }],
    sustainability: {
      co2eKg: 1,
      materials: ["Aceites esenciales", "Frasco vidrio"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["spray", "hogar"],
    featured: false,
  },
  {
    slug: "crema-manos-manteca-karite",
    category: "beauty",
    nameEs: "Crema de manos karite",
    nameEn: "Shea butter hand cream",
    shortEs: "Crema humectante, manteca de karite, 75ml.",
    shortEn: "Moisturizing cream, shea butter, 75ml.",
    longEs:
      "Crema de manos con manteca de karite, aceite de almendras y aloe vera. 75ml, sin fragancia.",
    longEn:
      "Hand cream with shea butter, sweet almond oil and aloe vera. 75ml, fragrance free.",
    priceArs: 11200,
    variants: [{ id: "75ml", label: "75ml", stock: 30 }],
    sustainability: {
      co2eKg: 1,
      materials: ["Manteca de karite", "Aceite de almendras"],
      origin: "Argentina",
      score: 5,
    },
    tags: ["crema", "manos"],
    featured: false,
  },
];

export const seedProducts: Product[] = seedProductsRaw.map((p, idx) => {
  const inStock = p.variants.some((v) => v.stock > 0);
  return {
    id: `prod-${idx + 1}`,
    slug: p.slug,
    category: p.category,
    name: { "es-AR": p.nameEs, "en-US": p.nameEn },
    shortDescription: { "es-AR": p.shortEs, "en-US": p.shortEn },
    longDescription: { "es-AR": p.longEs, "en-US": p.longEn },
    price: { amount: p.priceArs, currency: "ARS" },
    images: [
      img(`${p.slug}-1`),
      img(`${p.slug}-2`),
      img(`${p.slug}-3`),
    ],
    variants: p.variants.map((v) => ({
      id: v.id,
      label: v.label,
      swatch: v.swatch,
      stock: v.stock,
    })),
    sustainability: p.sustainability,
    tags: p.tags,
    featured: p.featured,
    inStock,
    createdAt: new Date(2026, 0, 1 + idx).toISOString(),
  };
});

export const seedUsers = [
  {
    id: "user-demo",
    email: "demo@example.com",
    name: "Demo User",
    addresses: [
      {
        fullName: "Demo User",
        street: "Av. Corrientes 1234",
        city: "Buenos Aires",
        state: "CABA",
        postalCode: "C1043",
        country: "Argentina",
        phone: "+54 11 5555-5555",
      },
    ],
  },
];

export const seedFeaturedSlugs = seedProducts
  .filter((p) => p.featured)
  .slice(0, 6)
  .map((p) => p.slug);
