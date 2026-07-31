import { BRAND } from "@/lib/brand";

const items = [
  `Packed in ${BRAND.city}`,
  BRAND.gstNote,
  BRAND.shippingNote,
  "Hand-inspected before dispatch",
  "Secure prepaid checkout",
];

export function SectionTicker() {
  const row = [...items, ...items];

  return (
    <div className="ticker-band marquee-wrap overflow-hidden border-y border-charcoal/20 bg-charcoal py-3.5 md:py-4">
      <div className="ticker-band__track flex w-max gap-10 whitespace-nowrap md:gap-14">
        {row.map((text, i) => (
          <span
            key={i}
            className="flex items-center gap-10 text-[10px] tracking-[0.3em] text-ivory/85 uppercase md:gap-14 md:text-[11px]"
          >
            {text}
            <span aria-hidden className="h-1 w-1 rounded-full bg-clay" />
          </span>
        ))}
      </div>
    </div>
  );
}
