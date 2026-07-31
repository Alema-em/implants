import { Gem, Package, ShieldCheck, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { homeValueProps } from "@/data/home-content";
import { Reveal } from "@/components/ui/Reveal";

const items: { icon: LucideIcon; tint: string; iconColor: string }[] = [
  { icon: Gem, tint: "bg-clay-soft", iconColor: "text-clay" },
  { icon: Package, tint: "bg-sage-soft", iconColor: "text-sage" },
  { icon: Truck, tint: "bg-sand/50", iconColor: "text-charcoal" },
  { icon: ShieldCheck, tint: "bg-clay-soft", iconColor: "text-clay" },
];

export function ValueProps() {
  return (
    <section className="relative overflow-hidden border-y border-hairline bg-ivory section-y-tight">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.92 0.03 130 / 0.35) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <header className="mx-auto max-w-xl text-center">
            <p className="eyebrow text-sage">Why IMPLANTS</p>
            <h2 className="font-editorial mt-3 text-[1.75rem] leading-[1.08] text-charcoal md:text-4xl">
              Built to arrive <em className="text-clay italic">beautifully.</em>
            </h2>
          </header>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {homeValueProps.map((item, i) => {
            const { icon: Icon, tint, iconColor } = items[i];
            return (
              <Reveal key={item.title} delayMs={i * 70}>
                <li className="value-card group h-full rounded-xl border border-hairline bg-stone/25 p-6 transition-all duration-500 hover:border-clay/25 hover:bg-ivory hover:shadow-[0_16px_40px_oklch(0.24_0.008_60/0.06)] md:p-7">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${tint} ${iconColor} transition-transform duration-500 group-hover:scale-105`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.35} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[11px] tracking-[0.22em] text-charcoal uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-charcoal/55">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
