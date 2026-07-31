import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/brand";

const items = [
  { text: "Curated ceramics", accent: false },
  { text: "Small batch", accent: true },
  { text: BRAND.city, accent: false },
  { text: "Objects for living", accent: true },
  { text: "Shipped across India", accent: false },
  { text: BRAND.gstNote, accent: false },
];

export function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="marquee-wrap group overflow-hidden border-y border-clay/30 bg-clay py-4 md:py-5">
      <div className="marquee flex w-max gap-14 whitespace-nowrap group-hover:[animation-play-state:paused] md:gap-20">
        {row.map((item, i) => (
          <span
            key={i}
            className={`flex items-center gap-14 text-[10px] tracking-[0.32em] uppercase md:gap-20 md:text-[11px] ${
              item.accent ? "font-editorial text-ivory italic" : "text-ivory/85"
            }`}
          >
            {item.text}
            <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-ivory/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
