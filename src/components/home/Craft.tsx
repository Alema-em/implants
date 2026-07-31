import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/brand";
import { images } from "@/lib/images";

export function Craft() {
  return (
    <section id="craft" className="section-y overflow-hidden px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-6 lg:gap-10">
          <div className="relative md:col-span-7 md:-ml-6 lg:-ml-10">
            <div className="image-frame relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[5/6]">
              <img
                src={images.craft}
                alt="Hands shaping clay on a wheel"
                loading="lazy"
                width={1400}
                height={1600}
                className="h-full w-full object-cover transition-transform duration-[2s] ease-out hover:scale-[1.03]"
                style={{ objectPosition: "center 35%" }}
              />
            </div>
            <blockquote className="absolute -right-2 -bottom-6 max-w-[14rem] border-l-2 border-clay bg-ivory/95 px-4 py-3 shadow-sm backdrop-blur-sm md:-right-8 md:max-w-xs md:px-5 md:py-4">
              <p className="font-editorial text-base leading-snug text-charcoal italic md:text-lg">
                &ldquo;Quiet objects for rooms that breathe.&rdquo;
              </p>
              <footer className="mt-2 text-[10px] tracking-[0.2em] text-charcoal/45 uppercase">
                Implants Nursery
              </footer>
            </blockquote>
          </div>

          <div className="md:col-span-5 md:pl-4 lg:pl-8">
            <p className="eyebrow">Our story — 04</p>
            <h2 className="font-editorial mt-4 text-[2.25rem] leading-[1.02] md:mt-6 md:text-6xl">
              From nursery,
              <br />
              <em className="font-light text-clay italic">with care.</em>
            </h2>
            <p className="mt-6 max-w-md text-[13px] leading-relaxed text-muted-foreground md:mt-8 md:text-sm">
              For years, our family has grown and sourced plants at Implants Nursery in {BRAND.city}.
              IMPLANTS is the objects line — ceramic planters chosen for form, glaze, and how they
              settle into a home.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-hairline py-6 md:mt-10">
              {[
                { n: "10+", label: "Curated pieces" },
                { n: "100%", label: "Hand-inspected" },
                { n: "48h", label: "Dispatch window" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-editorial text-2xl text-charcoal md:text-3xl">{stat.n}</p>
                  <p className="mt-1 text-[10px] tracking-[0.18em] text-charcoal/45 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link to="/shop" className="btn-ghost mt-8 inline-flex md:mt-10">
              Shop the collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
