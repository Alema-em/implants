import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductCard } from "@/components/product/ProductCard";
import { BRAND, SITE } from "@/lib/brand";
import { getFeaturedProducts, getProducts, getProductsBySpace } from "@/lib/products";
import { SPACES, getSpaceById, isSpaceId } from "@/data/spaces";
import type { SpaceId } from "@/data/spaces";

const shopSearchSchema = z.object({
  space: z.enum(["living", "dining", "bath", "bedroom"]).optional(),
});

export const Route = createFileRoute("/shop/")({
  validateSearch: shopSearchSchema,
  loaderDeps: ({ search }) => ({ space: search.space }),
  loader: async ({ deps }) => {
    const space = deps.space && isSpaceId(deps.space) ? deps.space : undefined;
    if (space) {
      const curated = await getProductsBySpace(space);
      return { products: curated, featured: [] as Awaited<ReturnType<typeof getFeaturedProducts>>, space };
    }
    const [products, featured] = await Promise.all([getProducts(), getFeaturedProducts()]);
    return { products, featured, space: undefined as SpaceId | undefined };
  },
  head: ({ loaderData }) => {
    const space = loaderData?.space ? getSpaceById(loaderData.space) : undefined;
    const title = space ? `${space.label} — Shop — ${SITE.title}` : `Shop — ${SITE.title}`;
    const description = space
      ? `${space.description} Ceramic planters from ${BRAND.name}.`
      : `Browse ceramic planters and quiet objects from ${BRAND.name}. ${BRAND.gstNote}. ${BRAND.shippingNote}.`;
    return {
      meta: [{ title }, { name: "description", content: description }],
    };
  },
  component: ShopPage,
});

function ShopPage() {
  const { products, featured, space } = Route.useLoaderData();
  const spaceMeta = space ? getSpaceById(space) : undefined;
  const rest = space ? products : products.filter((p) => !p.featured);

  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-charcoal px-6 pt-28 pb-16 text-ivory md:px-10 md:pt-36 md:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 70% 40%, oklch(0.56 0.094 42 / 0.35) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1400px]">
          <p className="eyebrow text-ivory/55">{spaceMeta ? "Shop by space" : "Collection"}</p>
          <h1 className="font-editorial mt-4 max-w-3xl text-[2.5rem] leading-[1.02] md:mt-6 md:text-7xl">
            {spaceMeta ? spaceMeta.label : "Ceramic planters."}
          </h1>
          <p className="mt-5 max-w-lg text-[13px] leading-relaxed text-ivory/70 md:mt-6 md:text-sm">
            {spaceMeta
              ? spaceMeta.description
              : `${BRAND.descriptor}. Curated by Implants Nursery, packed with care in ${BRAND.fullLocation}.`}
          </p>
          <p className="mt-6 text-[11px] tracking-[0.2em] text-ivory/45 uppercase">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
            {spaceMeta ? ` for ${spaceMeta.label.toLowerCase()}` : ` · ${BRAND.gstNote}`}
          </p>
        </div>
      </section>

      <div className="border-b border-hairline bg-ivory px-6 py-4 md:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2">
          <Link
            to="/shop"
            className={`rounded-full px-4 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors ${
              !space
                ? "bg-charcoal text-ivory"
                : "border border-hairline text-charcoal/60 hover:border-clay hover:text-clay"
            }`}
          >
            All
          </Link>
          {SPACES.map((s) => (
            <Link
              key={s.id}
              to="/shop"
              search={{ space: s.id }}
              className={`rounded-full px-4 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors ${
                space === s.id
                  ? "bg-charcoal text-ivory"
                  : "border border-hairline text-charcoal/60 hover:border-clay hover:text-clay"
              }`}
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      {!space && featured.length > 0 && (
        <section className="border-b border-hairline bg-stone/30 px-6 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-[1400px]">
            <p className="eyebrow">Curated picks</p>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
              {featured.slice(0, 2).map((product) => (
                <ProductCard key={product.id} product={product} size="hero" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-y px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow mb-8 md:mb-10">
            {spaceMeta ? `Chosen for ${spaceMeta.label.toLowerCase()}` : "All pieces"}
          </p>
          {rest.length === 0 ? (
            <p className="text-sm text-charcoal/55">No pieces curated for this space yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 md:gap-y-12 lg:grid-cols-4">
              {rest.map((product) => (
                <ProductCard key={product.id} product={product} space={space} />
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
