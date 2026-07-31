import type { SpaceId } from "@/data/spaces";

export type Product = {
  id: string;
  slug: string;
  sku: string;
  index: string;
  name: string;
  category: string;
  material: string;
  finish: string;
  color: string;
  priceInr: number;
  compareAtPriceInr?: number;
  descriptionShort: string;
  descriptionLong: string;
  heightCm: number;
  diameterCm: number;
  weightKg: number;
  drainageHole: boolean;
  placement: "indoor" | "outdoor" | "both";
  stockQuantity: number;
  featured: boolean;
  bestseller: boolean;
  vibe?: string;
  /** Rooms this pot is curated for (Spaces section + shop filters). */
  spaces: SpaceId[];
  /** Optional lifestyle image per space — falls back to `image` until photos land. */
  spaceImages?: Partial<Record<SpaceId, string>>;
  image: string;
  images: string[];
  boxLengthCm: number;
  boxWidthCm: number;
  boxHeightCm: number;
};
