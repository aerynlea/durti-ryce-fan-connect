import { supabase } from "./supabase";
import { normalizeProducts } from "./catalog.mjs";

export async function fetchMerchCatalog() {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      slug,
      name,
      description,
      image_url,
      product_url,
      badge,
      active,
      product_variants (
        id,
        name,
        color,
        size,
        price_cents,
        image_url,
        active
      )
    `)
    .eq("active", true)
    .order("created_at", { ascending: true });

  if (error) {
    throw error;
  }

  return normalizeProducts(data ?? []);
}
