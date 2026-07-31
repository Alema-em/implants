import {
  products as localProducts,
  getProductBySlug as getLocalProductBySlug,
  getProductsBySpace as getLocalProductsBySpace,
  getProductImageForSpace,
} from "@/data/products";
import {
  fetchProductBySlugFromSupabase,
  fetchProductsFromSupabase,
  isSupabaseConfigured,
} from "@/lib/supabase";
import type { SpaceId } from "@/data/spaces";
import type { Product } from "@/types/product";

export { getProductImageForSpace };

/** Products from Supabase when configured, otherwise local placeholders. */
export async function getProducts(): Promise<Product[]> {
  if (isSupabaseConfigured) {
    const remote = await fetchProductsFromSupabase();
    if (remote.length > 0) {
      // Merge local space curation until Supabase stores spaces columns.
      return remote.map((p) => {
        const local = localProducts.find((l) => l.slug === p.slug);
        return {
          ...p,
          spaces: local?.spaces ?? p.spaces ?? [],
          spaceImages: local?.spaceImages ?? p.spaceImages,
        };
      });
    }
  }
  return localProducts;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (isSupabaseConfigured) {
    const remote = await fetchProductBySlugFromSupabase(slug);
    if (remote) {
      const local = localProducts.find((l) => l.slug === slug);
      return {
        ...remote,
        spaces: local?.spaces ?? remote.spaces ?? [],
        spaceImages: local?.spaceImages ?? remote.spaceImages,
      };
    }
  }
  return getLocalProductBySlug(slug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.featured);
}

export async function getBestsellers(): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.bestseller);
}

export async function getProductsBySpace(space: SpaceId): Promise<Product[]> {
  if (isSupabaseConfigured) {
    const all = await getProducts();
    const filtered = all.filter((p) => p.spaces?.includes(space));
    if (filtered.length > 0) return filtered;
  }
  return getLocalProductsBySpace(space);
}
