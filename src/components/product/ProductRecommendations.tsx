import { useEffect, useState } from "react";
import { ProductRail } from "@/components/product/ProductRail";
import {
  getRecentlyViewedProducts,
  getSimilarProducts,
  writeRecentlyViewedSlug,
} from "@/lib/recommendations";
import type { Product } from "@/types/product";

type ProductRecommendationsProps = {
  product: Product;
};

export function ProductRecommendations({ product }: ProductRecommendationsProps) {
  const [recent, setRecent] = useState<Product[]>([]);
  const similar = getSimilarProducts(product);

  useEffect(() => {
    writeRecentlyViewedSlug(product.slug);
    setRecent(getRecentlyViewedProducts(product.slug));
  }, [product.slug]);

  return (
    <div className="mt-16 space-y-14 border-t border-hairline pt-14 md:mt-20 md:space-y-16 md:pt-16">
      {similar.length > 0 && (
        <ProductRail title="You may also like" subtitle="Similar forms and finishes" products={similar} />
      )}
      {recent.length > 0 && (
        <ProductRail title="Recently viewed" subtitle="Continue where you left off" products={recent} />
      )}
    </div>
  );
}
