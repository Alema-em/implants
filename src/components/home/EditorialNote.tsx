import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/motion";

export function EditorialNote() {
  return (
    <Reveal>
      <div className="section-surface relative overflow-hidden border-y border-hairline">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 70% 90% at 50% 50%, oklch(0.56 0.094 42 / 0.14) 0%, transparent 72%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1400px] px-5 py-16 text-center md:py-24">
          <p className="text-[10px] tracking-[0.34em] text-charcoal/40 uppercase">The distinction</p>
          <p className="font-editorial mx-auto mt-6 max-w-3xl text-[1.75rem] leading-[1.15] text-charcoal md:text-[2.75rem] lg:text-[3.25rem]">
            <SplitText text="We grow plants." baseDelayMs={100} stepMs={28} />
            <br />
            <span className="shimmer-clay italic">
              <SplitText text="We curate objects." baseDelayMs={550} stepMs={32} />
            </span>
          </p>
          <p className="mx-auto mt-6 max-w-md text-[13px] leading-relaxed text-charcoal/55">
            Two practices from the same family nursery in Bareilly — living things and the vessels
            that hold them.
          </p>
          <div className="mx-auto mt-10 flex items-center justify-center gap-4" aria-hidden>
            <span className="h-px w-16 bg-hairline" />
            <span className="font-editorial text-sm text-clay italic">Est. Bareilly</span>
            <span className="h-px w-16 bg-hairline" />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
