import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { AddToBagButton } from "@/components/cart/AddToBagButton";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductRecommendations } from "@/components/product/ProductRecommendations";
import { BRAND } from "@/lib/brand";
import { formatINR } from "@/lib/format";
import { getProductBySlug } from "@/lib/products";

export const Route = createFileRoute("/shop/$slug")({
  loader: async ({ params }) => {
    const product = await getProductBySlug(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.name} — ${BRAND.name}`
          : `Product — ${BRAND.name}`,
      },
      {
        name: "description",
        content: loaderData?.descriptionShort ?? BRAND.descriptor,
      },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const galleryImages =
    product.images.length > 1 ? product.images : [product.image, product.image];

  return (
    <SiteShell>
      <article className="section-y px-5 pt-28 md:px-10 md:pt-36">
        <div className="mx-auto max-w-[1400px]">
          <Link
            to="/shop"
            className="text-[11px] tracking-[0.22em] text-charcoal/55 uppercase transition-colors hover:text-charcoal"
          >
            ← All planters
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 md:grid-cols-2 md:gap-16 lg:gap-20">
            <ProductGallery images={galleryImages} alt={product.name} />

            <div className="flex flex-col justify-center">
              <p className="text-[11px] tracking-[0.24em] text-charcoal/55 uppercase">
                No. {product.index}
              </p>
              <h1 className="font-editorial mt-3 text-[2.25rem] leading-[1.02] text-charcoal md:text-5xl lg:text-6xl">
                {product.name}
              </h1>
              <p className="mt-4 text-[13px] text-charcoal/55 md:text-sm">{product.material}</p>
              {product.vibe && (
                <p className="font-editorial mt-2 text-base text-clay/90 italic md:text-lg">
                  {product.vibe}
                </p>
              )}

              <div className="mt-6 flex items-baseline gap-3">
                <p className="font-editorial text-2xl text-charcoal md:text-3xl">
                  {formatINR(product.priceInr)}
                </p>
                {product.compareAtPriceInr && (
                  <p className="text-sm text-charcoal/45 line-through">
                    {formatINR(product.compareAtPriceInr)}
                  </p>
                )}
              </div>
              <p className="mt-2 text-[11px] text-charcoal/45">{BRAND.gstNote}</p>

              <p className="mt-8 max-w-md text-[13px] leading-relaxed text-charcoal/60 md:text-sm">
                {product.descriptionLong}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-8 text-[13px] md:text-sm">
                <Spec label="Dimensions" value={`${product.heightCm} × ${product.diameterCm} cm`} />
                <Spec label="Weight" value={`${product.weightKg} kg`} />
                <Spec label="Drainage" value={product.drainageHole ? "Yes" : "No"} />
                <Spec label="Placement" value={product.placement} />
                <Spec label="Finish" value={product.finish} />
                <Spec label="SKU" value={product.sku} mono />
              </dl>

              <div className="mt-8 rounded-md border border-hairline bg-stone/40 px-4 py-4">
                <p className="text-[10px] tracking-[0.22em] text-charcoal/50 uppercase">
                  Packed in {BRAND.city}
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-charcoal/60">
                  Each planter is inspected and wrapped before dispatch from our Bareilly studio.{" "}
                  {BRAND.shippingNote}.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <AddToBagButton product={product} />
                <p className="text-[11px] text-charcoal/45">
                  {product.stockQuantity > 0
                    ? `${product.stockQuantity} in stock`
                    : "Out of stock"}
                </p>
              </div>
            </div>
          </div>

          <ProductRecommendations product={product} />
        </div>
      </article>
    </SiteShell>
  );
}

function Spec({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.22em] text-charcoal/45 uppercase">{label}</dt>
      <dd className={`mt-1.5 capitalize text-charcoal ${mono ? "font-mono text-xs normal-case" : ""}`}>
        {value}
      </dd>
    </div>
  );
}
