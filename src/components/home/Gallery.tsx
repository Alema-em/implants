import { images } from "@/lib/images";
import { BRAND } from "@/lib/brand";
import { Reveal } from "@/components/ui/Reveal";

export function Gallery() {
  return (
    <section className="section-y bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-ivory/50">In your homes</p>
              <h2 className="font-editorial mt-4 text-[2rem] leading-[1.02] md:text-6xl">
                @{BRAND.instagram}
              </h2>
            </div>
            <p className="max-w-xs text-[13px] text-ivory/55 md:text-sm">
              Tag your photograph with #inmyimplants to be featured in our journal.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-2 md:mt-12 md:grid-cols-4 md:gap-3">
          {images.gallery.map((src, i) => (
            <a
              key={i}
              href="/shop"
              className={`group relative overflow-hidden bg-charcoal ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto md:min-h-[420px]" : "aspect-square"
              }`}
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                width={800}
                height={800}
                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/25" />
              <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.22em] text-ivory/0 uppercase transition-colors duration-500 group-hover:text-ivory/80">
                0{i + 1}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
