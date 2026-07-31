import { createClient } from "@supabase/supabase-js";
import type { Product } from "@/types/product";
import { getSupabaseClientOptions } from "@/lib/supabase-options";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

const supabaseOptions = await getSupabaseClientOptions();

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, supabaseOptions)
  : null;

type ProductRow = {
  id: string;
  slug: string;
  sku: string;
  index_label: string;
  name: string;
  category: string;
  material: string;
  finish: string;
  color: string;
  price_inr: number;
  compare_at_price_inr: number | null;
  description_short: string;
  description_long: string;
  height_cm: number;
  diameter_cm: number;
  weight_kg: number;
  drainage_hole: boolean;
  placement: "indoor" | "outdoor" | "both";
  stock_quantity: number;
  featured: boolean;
  bestseller: boolean;
  vibe: string | null;
  image_url: string;
  images: string[];
  box_length_cm: number;
  box_width_cm: number;
  box_height_cm: number;
  is_active: boolean;
};

export function mapProductRow(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    sku: row.sku,
    index: row.index_label,
    name: row.name,
    category: row.category,
    material: row.material,
    finish: row.finish,
    color: row.color,
    priceInr: row.price_inr,
    compareAtPriceInr: row.compare_at_price_inr ?? undefined,
    descriptionShort: row.description_short,
    descriptionLong: row.description_long,
    heightCm: row.height_cm,
    diameterCm: row.diameter_cm,
    weightKg: row.weight_kg,
    drainageHole: row.drainage_hole,
    placement: row.placement,
    stockQuantity: row.stock_quantity,
    featured: row.featured,
    bestseller: row.bestseller,
    vibe: row.vibe ?? undefined,
    spaces: [],
    image: row.image_url,
    images: row.images?.length ? row.images : [row.image_url],
    boxLengthCm: row.box_length_cm,
    boxWidthCm: row.box_width_cm,
    boxHeightCm: row.box_height_cm,
  };
}

export async function fetchProductsFromSupabase(): Promise<Product[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("index_label", { ascending: true });

  if (error) {
    console.warn("[supabase] fetchProducts failed, using local data:", error.message);
    return [];
  }

  return (data as ProductRow[]).map(mapProductRow);
}

export async function fetchProductBySlugFromSupabase(slug: string): Promise<Product | undefined> {
  if (!supabase) return undefined;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error || !data) return undefined;
  return mapProductRow(data as ProductRow);
}
