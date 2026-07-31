import { BRAND } from "@/lib/brand";

const items = [
  { label: "GST inclusive", detail: BRAND.gstNote },
  { label: "Pan-India shipping", detail: BRAND.shippingNote },
  { label: "Packed in Bareilly", detail: "From Implants Nursery" },
  { label: "Secure checkout", detail: "Prepaid via Razorpay" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-hairline bg-stone/50">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px bg-hairline md:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.label}
            className="trust-cell bg-ivory px-5 py-5 md:px-8 md:py-6"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <p className="text-[10px] tracking-[0.24em] text-charcoal uppercase">{item.label}</p>
            <p className="mt-1.5 text-[12px] text-charcoal/55">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
