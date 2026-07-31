import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/brand";
import { images } from "@/lib/images";
import { useHomeExperience } from "@/context/home-experience-context";
import { DriftStamp, SplitText } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

export function Hero() {
  const { heroRevealed, loaderExiting } = useHomeExperience();
  const showHero = heroRevealed || loaderExiting;

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-charcoal">
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-[1.6s] ease-out",
          showHero ? "opacity-100" : "opacity-0",
        )}
      >
        <img
          src={images.hero}
          alt=""
          aria-hidden
          width={1600}
          height={1920}
          className={cn(
            "hero-ken-burns h-full w-full object-cover opacity-90",
            heroRevealed && "is-active",
          )}
          style={{ objectPosition: "50% 42%" }}
        />
      </div>

      <div className="hero-orb pointer-events-none absolute top-[18%] right-[8%] hidden h-32 w-32 rounded-full md:block" aria-hidden />
      <DriftStamp className="hero-float hero-float--tl">Vol. 01 — Launch</DriftStamp>
      <DriftStamp className="hero-float hero-float--br drift-stamp--reverse">
        28.37° N · {BRAND.city}
      </DriftStamp>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, oklch(0.24 0.008 60 / 0.72) 0%, oklch(0.24 0.008 60 / 0.35) 42%, transparent 68%), linear-gradient(180deg, oklch(0.24 0.008 60 / 0.4) 0%, transparent 35%, oklch(0.24 0.008 60 / 0.85) 100%)",
        }}
      />

      <div
        className="relative z-10 flex min-h-[100dvh] flex-col px-5 md:px-10"
        style={{
          paddingTop: "calc(env(safe-area-inset-top) + var(--nav-height) + 0.75rem)",
          paddingBottom: "calc(env(safe-area-inset-bottom) + 2rem)",
        }}
      >
        <p
          className={cn(
            "inline-flex w-fit items-center gap-2 rounded-full border border-ivory/20 bg-ivory/10 px-3 py-1.5 text-[10px] tracking-[0.26em] text-ivory/90 uppercase backdrop-blur-md transition-all duration-1000 ease-out",
            heroRevealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
          style={{ transitionDelay: "200ms" }}
        >
          <span className="hero-pulse-dot h-1.5 w-1.5 rounded-full bg-clay" aria-hidden />
          Volume 01 — Launch Edition
        </p>

        <div className="flex-1" />

        <div className="max-w-2xl md:max-w-4xl">
          <p
            className={cn(
              "font-editorial mb-2 text-[2.5rem] leading-none tracking-tight text-ivory sm:text-4xl md:mb-3 md:text-5xl lg:text-6xl transition-all duration-1000 ease-out",
              heroRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            )}
            style={{ transitionDelay: "280ms" }}
          >
            {BRAND.name}
          </p>
          <p
            className={cn(
              "mb-4 text-[11px] tracking-[0.32em] text-ivory/70 uppercase transition-all duration-1000 ease-out md:mb-5",
              heroRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            )}
            style={{ transitionDelay: "380ms" }}
          >
            {BRAND.tagline}
          </p>
          <h1
            className={cn(
              "font-editorial text-[1.85rem] leading-[1.05] tracking-tight text-ivory/95 sm:text-3xl md:text-4xl md:leading-[1.05] lg:text-5xl",
              !heroRevealed && "opacity-0",
            )}
          >
            {heroRevealed ? (
              <>
                <SplitText text="Quiet objects," baseDelayMs={500} stepMs={32} />
                <br />
                <span className="inline-block">
                  <SplitText
                    text="slowly"
                    charClassName="text-clay italic font-light"
                    baseDelayMs={900}
                    stepMs={45}
                  />
                  <SplitText text=" made." baseDelayMs={1150} stepMs={35} />
                </span>
              </>
            ) : (
              <>
                Quiet objects,
                <br />
                <em className="font-light text-clay italic">slowly</em> made.
              </>
            )}
          </h1>
          <p
            className={cn(
              "mt-5 max-w-md text-[13px] leading-relaxed text-ivory/80 transition-all duration-1000 ease-out md:mt-6 md:text-sm",
              heroRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            )}
            style={{ transitionDelay: "650ms" }}
          >
            Ceramic planters for rooms that feel considered. Packed in {BRAND.city}, delivered
            across India.
          </p>
          <div
            className={cn(
              "mt-8 flex flex-col gap-5 transition-all duration-1000 ease-out sm:flex-row sm:items-center md:mt-10",
              heroRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            )}
            style={{ transitionDelay: "800ms" }}
          >
            <Link
              to="/shop"
              className="btn-magnetic inline-flex items-center justify-center gap-3 rounded-full bg-ivory px-8 py-4 text-[11px] tracking-[0.22em] text-charcoal uppercase"
            >
              Shop the collection
              <span className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
            <p className="font-editorial text-base text-ivory/55 italic md:text-lg">
              <span className="hero-rotate-phrase">Objects, not clutter.</span>
            </p>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "absolute right-5 bottom-5 z-10 hidden flex-col items-end gap-2 text-[10px] tracking-[0.3em] text-ivory/50 uppercase transition-opacity duration-1000 md:right-10 md:bottom-8 sm:flex",
          heroRevealed ? "opacity-100" : "opacity-0",
        )}
        style={{ transitionDelay: "1000ms" }}
      >
        <span className="hero-scroll-cue h-12 w-px bg-ivory/30" />
        Scroll
      </div>
    </section>
  );
}
