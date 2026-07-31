import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { getBestsellers } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { formatINR } from "@/lib/format";
import { images } from "@/lib/images";

export function BestSellers() {
  const list = getBestsellers();

  return (
    <section className="section-y px-5 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <header className="max-w-xl md:max-w-2xl">
            <p className="eyebrow">Best sellers — 03</p>
            <h2 className="font-editorial mt-4 text-[1.75rem] leading-[1.08] text-charcoal md:text-5xl">
              Returned to, again and again.
            </h2>
            <p className="mt-3 text-[13px] text-charcoal/55 md:text-sm">
              The planters our customers choose most — balanced, versatile, and easy to live with.
            </p>
          </header>
        </Reveal>

        <div className="mt-8 divide-y divide-hairline border-y border-hairline md:mt-12">
          {list.map((product, i) => (
            <BestSellerRow key={product.id} product={product} rank={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellerRow({
  product,
  rank,
}: {
  product: ReturnType<typeof getBestsellers>[number];
  rank: number;
}) {
  const [imgSrc, setImgSrc] = useState(product.image);

  return (
    <Link
      to="/shop/$slug"
      params={{ slug: product.slug }}
      className="group grid grid-cols-[80px_1fr_auto] items-center gap-4 py-5 md:grid-cols-[120px_1fr_auto_auto] md:gap-8 md:py-8"
    >
      <div className="image-frame aspect-square w-20 overflow-hidden md:w-30">
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          width={200}
          height={200}
          className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          onError={() => setImgSrc(images.products.terra)}
        />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] tracking-[0.25em] text-charcoal/45 uppercase">
          No. <span className="rank-slide">{String(rank).padStart(2, "0")}</span>
        </p>
        <h3 className="font-editorial mt-1 text-xl text-charcoal md:text-3xl">{product.name}</h3>
        <p className="mt-1 text-[11px] text-charcoal/50 md:text-sm">{product.material}</p>
      </div>
      <span className="text-sm text-charcoal tabular-nums">{formatINR(product.priceInr)}</span>
      <span className="hidden text-lg text-charcoal transition-transform duration-500 group-hover:translate-x-1 md:inline md:text-xl">
        →
      </span>
    </Link>
  );
}
