import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { formatINR } from "@/lib/format";
import { trackOrder, type TrackedOrder } from "@/lib/track.functions";

export const Route = createFileRoute("/track")({
  component: TrackPage,
});

const STATUS_LABEL: Record<string, string> = {
  paid: "Order confirmed",
  packed: "Packed — ready to ship",
  shipped: "Shipped",
  delivered: "Delivered",
};

function TrackPage() {
  const trackFn = useServerFn(trackOrder);
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TrackedOrder | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      const data = await trackFn({
        data: {
          orderNumber,
          email: email || undefined,
          phone: phone || undefined,
        },
      });
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not find order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteShell>
      <section className="px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-lg">
          <p className="eyebrow">Support</p>
          <h1 className="font-editorial mt-3 text-[2rem] text-charcoal md:text-5xl">Track your order</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-charcoal/60">
            Enter your order number and the email or phone used at checkout.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <Field
              label="Order number"
              value={orderNumber}
              onChange={setOrderNumber}
              placeholder="IMP-000001"
              required
            />
            <Field
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="you@email.com"
            />
            <p className="text-center text-[11px] tracking-[0.16em] text-charcoal/40 uppercase">or</p>
            <Field
              label="Phone"
              type="tel"
              value={phone}
              onChange={setPhone}
              placeholder="10-digit mobile"
            />

            {error && (
              <p className="rounded-lg border border-clay/30 bg-clay/5 px-4 py-3 text-sm text-clay">
                {error}
              </p>
            )}

            <button type="submit" className="btn-luxury w-full" disabled={loading}>
              {loading ? "Looking up…" : "Track order"}
            </button>
          </form>

          {result && (
            <div className="mt-10 rounded-2xl border border-hairline bg-stone/30 p-5 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-editorial text-xl text-charcoal">{result.orderNumber}</p>
                  <p className="mt-1 text-[11px] text-charcoal/50">
                    {new Date(result.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <span className="rounded-full bg-charcoal px-3 py-1 text-[10px] tracking-[0.14em] text-ivory uppercase">
                  {STATUS_LABEL[result.status] ?? result.status}
                </span>
              </div>

              <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-sm text-charcoal/70">
                {result.items.map((item, i) => (
                  <li key={i}>
                    {item.name} × {item.quantity}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm text-charcoal/60">
                Shipping to {result.shippingAddress.city}, {result.shippingAddress.state}{" "}
                {result.shippingAddress.pincode}
              </p>
              <p className="mt-2 font-editorial text-lg text-charcoal">{formatINR(result.totalInr)}</p>

              {result.trackingId ? (
                <p className="mt-4 text-[11px] tracking-[0.14em] text-charcoal/55 uppercase">
                  Tracking ID: {result.trackingId}
                </p>
              ) : (
                <p className="mt-4 text-sm text-charcoal/50">
                  Tracking details will appear here once your order ships.
                </p>
              )}
            </div>
          )}

          <p className="mt-8 text-center text-sm text-charcoal/50">
            Need help?{" "}
            <Link to="/contact" className="text-charcoal underline-offset-2 hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] tracking-[0.16em] text-charcoal/55 uppercase">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-full border border-hairline bg-transparent px-5 py-3.5 text-base text-charcoal outline-none focus:border-charcoal/30"
      />
    </label>
  );
}
