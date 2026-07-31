import { Link } from "@tanstack/react-router";
import { images } from "@/lib/images";

export function Editorial() {
  return (
    <section className="relative">
      <div className="relative aspect-[3/4] w-full overflow-hidden md:aspect-[21/9]">
        <img
          src={images.lifestyle}
          alt="Ceramic planter in a sunlit Indian home"
          loading="lazy"
          width={1600}
          height={1104}
          className="h-full w-full object-cover transition-transform duration-[2s] ease-out hover:scale-[1.02]"
          style={{ objectPosition: "55% center" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.24 0.008 60 / 0.75) 0%, oklch(0.24 0.008 60 / 0.2) 55%, transparent 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-end p-6 md:items-center md:p-16 lg:p-20">
          <div className="max-w-lg text-ivory">
            <p className="eyebrow" style={{ color: "oklch(0.972 0.014 85 / 0.8)" }}>
              Editorial
            </p>
            <h2 className="font-editorial mt-4 text-[2.25rem] leading-[1.02] md:mt-6 md:text-6xl">
              A room, <em className="font-light italic">softened.</em>
            </h2>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-ivory/90 md:mt-6 md:text-sm">
              How a single ceramic planter changes the temperature of a room. Objects for living,
              from our family nursery in Bareilly.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-3 border-b border-ivory pb-1 text-[11px] tracking-[0.22em] uppercase md:mt-8"
            >
              Explore the collection →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
