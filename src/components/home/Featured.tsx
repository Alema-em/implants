import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { products } from "@/data/products";
import { formatINR } from "@/lib/format";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/types/product";

/** Lead with photographed pieces so the client demo never opens on stock. */
const FEATURED_ORDER = ["mehra-pot", "arka-urn", "sage-cylinder", "noor-vessel"] as const;

function orderedCollection(): Product[] {
  const rank = new Map(FEATURED_ORDER.map((slug, i) => [slug, i]));
  return [...products].sort((a, b) => {
    const ai = rank.get(a.slug as (typeof FEATURED_ORDER)[number]);
    const bi = rank.get(b.slug as (typeof FEATURED_ORDER)[number]);
    if (ai == null && bi == null) return 0;
    if (ai == null) return 1;
    if (bi == null) return -1;
    return ai - bi;
  });
}

export function Featured() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const collection = orderedCollection();

  const scroll = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".collection-card");
    const gap = 16;
    const amount = card ? card.offsetWidth + gap : 280;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="featured" className="border-y border-hairline bg-ivory section-y-tight">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <header className="text-center">
            <h2 className="font-editorial text-[1.5rem] tracking-[0.12em] text-charcoal uppercase md:text-3xl">
              The collection
            </h2>
            <Link
              to="/shop"
              className="mt-3 inline-block text-[10px] tracking-[0.28em] text-charcoal/55 uppercase transition-colors hover:text-clay"
            >
              View all
            </Link>
          </header>
        </Reveal>

        <div className="relative mt-8 md:mt-10">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="collection-scroll-btn absolute top-[38%] -left-1 z-10 hidden -translate-y-1/2 md:flex"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="collection-scroll-btn absolute top-[38%] -right-1 z-10 hidden -translate-y-1/2 md:flex"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
          </button>

          <div
            ref={scrollRef}
            className="collection-row -mx-5 flex gap-4 overflow-x-auto px-5 pb-1 md:mx-0 md:gap-5 md:px-0"
          >
            {collection.map((product) => (
              <CollectionCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CollectionCard({ product }: { product: Product }) {
  const onSale =
    product.compareAtPriceInr != null && product.compareAtPriceInr > product.priceInr;
  const savePct = onSale
    ? Math.round((1 - product.priceInr / product.compareAtPriceInr!) * 100)
    : 0;

  return (
    <Link
      to="/shop/$slug"
      params={{ slug: product.slug }}
      className="collection-card group w-[44vw] shrink-0 sm:w-[200px] md:w-[240px] lg:w-[260px]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-stone">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={520}
          height={680}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          style={{ objectPosition: "50% 65%" }}
          onError={(e) => {
            e.currentTarget.src = images.products.mehra;
          }}
        />
        {product.bestseller && (
          <span className="absolute top-2.5 right-2.5 bg-charcoal px-2 py-1 text-[9px] tracking-[0.18em] text-ivory uppercase">
            Bestseller
          </span>
        )}
      </div>

      <div className="pt-3 text-center">
        {onSale && (
          <p className="text-[10px] tracking-[0.16em] text-clay uppercase">Save {savePct}%</p>
        )}
        <h3 className="font-editorial mt-1 text-[13px] leading-snug tracking-[0.08em] text-charcoal uppercase md:text-sm">
          {product.name}
        </h3>
        <div className="mt-1.5 flex items-center justify-center gap-2 text-[12px] tabular-nums">
          <span className="font-medium text-charcoal">{formatINR(product.priceInr)}</span>
          {onSale && (
            <span className="text-charcoal/40 line-through">{formatINR(product.compareAtPriceInr!)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
