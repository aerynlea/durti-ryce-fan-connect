import { webLink } from "./external-link.mjs";

export function reconcileSelections(items, current, key) {
  return Object.fromEntries(items.flatMap((item) => {
    const options = item[key];
    if (!options?.length) return [];
    const previous = Object.hasOwn(current, item.id) ? current[item.id] : undefined;
    return [[item.id, options.includes(previous) ? previous : options[0]]];
  }));
}

export function normalizeProducts(rows) {
  const products = new Map();
  for (const row of rows) {
    const id = row?.slug || row?.id;
    if (!id || typeof row.name !== "string" || !row.name.trim() || products.has(id)) continue;
    const variants = (Array.isArray(row.product_variants) ? row.product_variants : [])
      .filter((variant) => variant?.active === true && Number.isSafeInteger(variant.price_cents) && variant.price_cents >= 0);
    // A missing price or a product with no active variants is not a free product.
    if (!variants.length) continue;
    const options = (key) => [...new Set(variants.map((variant) => variant[key]?.trim?.()).filter(Boolean))];
    const colors = options("color");
    const sizes = options("size");
    products.set(id, {
      id,
      name: row.name,
      price: Math.min(...variants.map((variant) => variant.price_cents)) / 100,
      description: row.description || "Live store item from the shared merch backend.",
      badge: row.badge || "Backend product",
      image: webLink(row.image_url),
      productUrl: webLink(row.product_url),
      colors: colors.length ? colors : undefined,
      sizes: sizes.length ? sizes : undefined,
    });
  }
  return [...products.values()];
}
