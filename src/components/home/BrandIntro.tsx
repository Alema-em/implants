import { Link } from "@tanstack/react-router";
import { Lock, MapPin, Receipt, Truck } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";

const trust = [
  { icon: Receipt, label: "GST inclusive", detail: BRAND.gstNote, tint: "bg-clay-soft" },
  { icon: Truck, label: "Pan-India shipping", detail: BRAND.shippingNote, tint: "bg-sage-soft" },
  { icon: MapPin, label: "Packed in Bareilly", detail: "From Implants Nursery", tint: "bg-sand/40" },
  { icon: Lock, label: "Secure checkout", detail: "Prepaid via Razorpay", tint: "bg-clay-soft" },
];

export function BrandIntro() {
  return (
    <section className="brand-intro relative overflow-hidden border-y border-hairline bg-ivory">
      <div className="brand-intro__grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="brand-intro__sage-wash pointer-events-none absolute top-0 right-0 h-full w-1/2" aria-hidden />

      <div className="relative border-b border-hairline bg-gradient-to-r from-ivory via-stone/30 to-sage-soft/50">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
          {trust.map((item, i) => (
            <div
              key={item.label}
              className="trust-cell flex gap-3 border-b border-hairline px-5 py-5 odd:border-r md:border-b-0 md:border-r md:last:border-r-0 md:px-7 md:py-6"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${item.tint}`}
              >
                <item.icon className="h-3.5 w-3.5 text-clay" strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.22em] text-charcoal uppercase">{item.label}</p>
                <p className="mt-1 text-[12px] leading-snug text-charcoal/55">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-12 md:px-10 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="brand-intro__collage relative mx-auto max-w-md lg:max-w-none">
              <div className="image-frame aspect-[4/5] overflow-hidden rounded-xl bg-muted ring-2 ring-sage/20">
                <img
                  src={images.craft}
                  alt="Hands working with clay at Implants Nursery"
                  loading="lazy"
                  width={900}
                  height={1125}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "center 30%" }}
                />
              </div>
              <div className="brand-intro__float image-frame absolute -right-3 -bottom-6 aspect-[3/4] w-[42%] overflow-hidden rounded-lg shadow-xl ring-2 ring-clay/30 md:-right-6 md:-bottom-8 md:w-[38%]">
                <img
                  src={images.products.terra}
                  alt="Terra ceramic planter"
                  loading="lazy"
                  width={500}
                  height={650}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="brand-intro__stamp" aria-hidden>
                Implants
                <br />
                Nursery
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <p className="eyebrow text-sage">The distinction</p>
            <h2 className="font-editorial mt-4 text-[2.25rem] leading-[1.06] text-charcoal md:text-5xl lg:text-[3.25rem]">
              <SplitText text="We grow plants." baseDelayMs={80} stepMs={26} />
              <br />
              <span className="text-clay italic">
                <SplitText text="We curate objects." baseDelayMs={480} stepMs={30} />
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-[14px] leading-relaxed text-charcoal/60 md:text-[15px]">
              Two practices from the same family in {BRAND.city} — living things nurtured at the
              nursery, and the ceramic vessels we choose to hold them in your home.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-10">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3 text-[10px] tracking-[0.2em] text-ivory uppercase transition-transform duration-500 hover:-translate-y-0.5"
              >
                Shop the collection
                <span aria-hidden>→</span>
              </Link>
              <span className="rounded-full border border-sage/30 bg-sage-soft/50 px-4 py-2 text-[10px] tracking-[0.18em] text-charcoal/55 uppercase">
                Est. {BRAND.city}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
