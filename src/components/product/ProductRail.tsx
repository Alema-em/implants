import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types/product";

type ProductRailProps = {
  title: string;
  subtitle?: string;
  products: Product[];
};

export function ProductRail({ title, subtitle, products }: ProductRailProps) {
  if (products.length === 0) return null;

  return (
    <section>
      <header className="mb-6 md:mb-8">
        <h2 className="font-editorial text-2xl text-charcoal md:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 text-[13px] text-charcoal/50">{subtitle}</p>}
      </header>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} showIndex={false} />
        ))}
      </div>
    </section>
  );
}
