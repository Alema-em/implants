import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/brand";
import { images } from "@/lib/images";
import { SPACES, type SpaceId } from "@/data/spaces";
import { getProductsBySpace } from "@/data/products";

const spaceHeroImages: Record<SpaceId, string> = {
  living: images.spaces.living,
  dining: images.spaces.dining,
  bath: images.spaces.bath,
  bedroom: images.spaces.bedroom,
};

export function Spaces() {
  return (
    <section id="spaces" className="section-band-charcoal relative overflow-hidden section-y-tight px-6 text-ivory md:px-10">
      <div className="section-band-charcoal__glow pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full" aria-hidden />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] tracking-[0.32em] text-sage uppercase">Shop by space</p>
            <h2 className="font-editorial mt-4 text-[2.25rem] leading-[1.02] md:mt-5 md:text-6xl">
              For every <em className="text-clay italic">quiet</em> room.
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex self-start items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase transition-colors duration-500 hover:border-clay hover:text-clay md:self-end"
          >
            Browse all
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-12 md:grid-cols-4 md:gap-5">
          {SPACES.map((s, i) => {
            const count = getProductsBySpace(s.id).length;
            return (
              <Link
                key={s.id}
                to="/shop"
                search={{ space: s.id }}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl md:aspect-[3/4]"
              >
                <img
                  src={spaceHeroImages[s.id]}
                  alt={s.label}
                  loading="lazy"
                  width={1000}
                  height={1300}
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  style={{ objectPosition: "center 40%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-clay/20" />
                <span
                  className={`absolute top-4 left-4 h-1 w-8 rounded-full ${s.accent}`}
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-6">
                  <div>
                    <p className="text-[10px] tracking-[0.3em] text-ivory/75 uppercase">
                      {String(i + 1).padStart(2, "0")} — {count} {count === 1 ? "piece" : "pieces"}
                    </p>
                    <h3 className="font-editorial mt-2 text-[1.75rem] md:text-3xl">{s.label}</h3>
                    <p className="mt-2 max-w-[12rem] text-[11px] leading-relaxed text-ivory/60">
                      {s.tone}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-lg transition-all duration-500 group-hover:border-clay group-hover:bg-clay/20">
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="mt-8 text-center text-[11px] tracking-[0.2em] text-ivory/40 uppercase md:mt-10">
          Packed in {BRAND.city} · {BRAND.shippingNote}
        </p>
      </div>
    </section>
  );
}
