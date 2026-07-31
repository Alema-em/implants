import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { homeReviews, REVIEW_SUMMARY } from "@/data/home-content";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i < count ? "fill-clay text-clay" : "text-charcoal/15"}`}
          strokeWidth={1.25}
        />
      ))}
    </span>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = homeReviews[index];
  const thumb = images.gallery[index % images.gallery.length];

  const prev = () => setIndex((i) => (i === 0 ? homeReviews.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === homeReviews.length - 1 ? 0 : i + 1));

  return (
    <section className="border-y border-hairline bg-stone/20 section-y-tight">
      <div className="mx-auto max-w-[900px] px-5 md:px-10">
        <Reveal>
          <header className="text-center">
            <h2 className="font-editorial text-[1.5rem] tracking-[0.12em] text-charcoal uppercase md:text-3xl">
              Let customers speak for us
            </h2>
            <div className="mt-4 flex flex-col items-center gap-2">
              <Stars count={5} />
              <p className="text-[12px] text-charcoal/55">
                <span className="font-medium text-charcoal">{REVIEW_SUMMARY.average}</span> from{" "}
                {REVIEW_SUMMARY.count} reviews
              </p>
            </div>
          </header>
        </Reveal>

        <Reveal delayMs={100}>
          <article className="mt-8 rounded-xl border border-hairline bg-ivory p-5 md:mt-10 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-stone md:h-32 md:w-32">
                <img
                  src={thumb}
                  alt=""
                  width={128}
                  height={128}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <Stars count={review.rating} />
                <h3 className="mt-3 font-editorial text-xl text-charcoal md:text-2xl">
                  {review.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-charcoal/60">{review.body}</p>
                <p className="mt-4 text-[11px] tracking-[0.14em] text-charcoal/45 uppercase">
                  {review.name} · {review.city} · {review.product} · {review.date}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={prev}
                className="collection-scroll-btn"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.25} />
              </button>
              <div className="flex gap-2" aria-hidden>
                {homeReviews.map((r, i) => (
                  <span
                    key={r.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? "w-5 bg-clay" : "w-1.5 bg-charcoal/15"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                className="collection-scroll-btn"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
