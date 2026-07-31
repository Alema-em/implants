import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { formatINR } from "@/lib/format";
import { images } from "@/lib/images";
import { getProductImageForSpace } from "@/lib/products";
import { cn } from "@/lib/utils";
import type { SpaceId } from "@/data/spaces";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  showIndex?: boolean;
  size?: "default" | "hero";
  /** When set, prefer the space lifestyle photo for this card. */
  space?: SpaceId;
};

export function ProductCard({
  product,
  showIndex = true,
  size = "default",
  space,
}: ProductCardProps) {
  const preferred = getProductImageForSpace(product, space);
  const [imgSrc, setImgSrc] = useState(preferred);
  const isHero = size === "hero";

  return (
    <Link
      to="/shop/$slug"
      params={{ slug: product.slug }}
      className={cn("group block", isHero && "h-full")}
    >
      <div
        className={cn(
          "image-frame relative overflow-hidden bg-stone",
          isHero ? "aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5]" : "aspect-[4/5]",
        )}
      >
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          width={1000}
          height={1200}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          style={{ objectPosition: isHero ? "50% 65%" : "50% 50%" }}
          onError={() => setImgSrc(product.image || images.products.terra)}
        />
        {showIndex && (
          <span className="absolute top-4 left-4 z-10 text-[10px] tracking-[0.25em] text-ivory/90 uppercase mix-blend-difference">
            {product.index}
          </span>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="absolute right-4 bottom-4 z-10 translate-y-2 text-[10px] tracking-[0.22em] text-ivory uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View →
        </span>
      </div>
      <div
        className={cn(
          "flex items-start justify-between gap-2",
          isHero ? "mt-4 md:mt-5" : "mt-3 md:mt-4",
        )}
      >
        <div className="min-w-0">
          <h3
            className={cn(
              "font-editorial leading-tight text-charcoal transition-colors group-hover:text-clay",
              isHero ? "text-xl md:text-3xl" : "text-[15px] md:text-xl",
            )}
          >
            {product.name}
          </h3>
          {product.vibe && (
            <p className="mt-2 hidden text-[10px] tracking-[0.18em] text-clay/90 uppercase group-hover:block">
              {product.vibe}
            </p>
          )}
          <p
            className={cn(
              "mt-1 truncate text-charcoal/50",
              isHero ? "text-xs md:text-sm" : "text-[11px] md:text-xs",
            )}
          >
            {product.material}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 tabular-nums text-charcoal",
            isHero ? "font-editorial text-base md:text-lg" : "text-[11px] md:text-xs",
          )}
        >
          {formatINR(product.priceInr)}
        </span>
      </div>
    </Link>
  );
}
