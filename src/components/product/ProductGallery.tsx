import { useState } from "react";
import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  images: string[];
  alt: string;
};

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const slides = images.length > 0 ? images : [""];

  return (
    <div className="space-y-3">
      <div className="image-frame relative aspect-[4/5] overflow-hidden bg-stone">
        <img
          key={slides[active]}
          src={slides[active]}
          alt={alt}
          width={1200}
          height={1500}
          className="h-full w-full object-cover transition-opacity duration-500"
        />
      </div>
      {slides.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {slides.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "relative h-16 w-14 shrink-0 overflow-hidden border bg-stone transition-colors md:h-20 md:w-16",
                i === active ? "border-charcoal" : "border-hairline opacity-70 hover:opacity-100",
              )}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
