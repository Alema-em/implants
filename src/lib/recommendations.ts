import { products } from "@/data/products";
import type { Product } from "@/types/product";

const RECENTLY_VIEWED_KEY = "implants-recently-viewed";
const MAX_RECENT = 6;

export function getSimilarProducts(current: Product, limit = 4): Product[] {
  const priceMin = current.priceInr * 0.7;
  const priceMax = current.priceInr * 1.35;

  return products
    .filter(
      (p) =>
        p.id !== current.id &&
        p.category === current.category &&
        p.priceInr >= priceMin &&
        p.priceInr <= priceMax,
    )
    .sort((a, b) => {
      const score = (p: Product) =>
        (p.bestseller ? 2 : 0) + (p.featured ? 1 : 0) - Math.abs(p.priceInr - current.priceInr) / 1000;
      return score(b) - score(a);
    })
    .slice(0, limit);
}

export function readRecentlyViewedSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeRecentlyViewedSlug(slug: string) {
  if (typeof window === "undefined") return;
  const existing = readRecentlyViewedSlugs().filter((s) => s !== slug);
  const next = [slug, ...existing].slice(0, MAX_RECENT);
  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
}

export function getRecentlyViewedProducts(currentSlug: string, limit = 4): Product[] {
  return readRecentlyViewedSlugs()
    .filter((slug) => slug !== currentSlug)
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p))
    .slice(0, limit);
}
