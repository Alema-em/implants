import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/brand";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-clay via-clay to-charcoal px-5 py-16 text-ivory md:px-10 md:py-24">
      <div className="newsletter-blob pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-sage/30 opacity-40" aria-hidden />
      <div className="newsletter-blob newsletter-blob--b pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-ivory/10 opacity-30" aria-hidden />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-2 ring-ivory/15 lg:aspect-[5/4]">
            <img
              src={images.lifestyle}
              alt="Ceramic planter in a sunlit home"
              loading="lazy"
              width={800}
              height={640}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
            <p className="absolute bottom-4 left-4 text-[10px] tracking-[0.24em] text-ivory/80 uppercase">
              @{BRAND.instagram}
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal delayMs={80}>
            <p className="text-[11px] tracking-[0.28em] text-ivory/55 uppercase">Stay in touch</p>
            <h2 className="font-editorial mt-5 text-[2rem] leading-[1.02] md:text-5xl">
              Slow letters,
              <br />
              <em className="font-light text-sage-soft italic">once a season.</em>
            </h2>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-ivory/75 md:text-sm">
              New editions, studio notes from Bareilly, and the occasional essay on living quietly.
            </p>
          </Reveal>

          <Reveal delayMs={160}>
            <p className="mt-8 max-w-md rounded-2xl border border-ivory/20 bg-ivory/10 px-5 py-4 text-[13px] leading-relaxed text-ivory/80 backdrop-blur-sm">
              Newsletter opens with Volume 02. Meanwhile, write us at{" "}
              <a
                href={`mailto:${BRAND.supportEmail}`}
                className="text-ivory underline-offset-2 hover:underline"
              >
                {BRAND.supportEmail}
              </a>
              .
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-ivory/70 uppercase transition-colors hover:text-ivory"
            >
              Explore the collection →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
