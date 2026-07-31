import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { useCart } from "@/context/cart-context";
import { BRAND } from "@/lib/brand";
import { formatINR } from "@/lib/format";
import { loadRazorpayScript } from "@/lib/razorpay-client";
import { formatPaymentError } from "@/lib/payment-errors";
import { createRazorpayOrder, verifyRazorpayPayment } from "@/lib/checkout.functions";
import { SHIPPING_FLAT_INR, type CheckoutPayload, type VerifiedOrder } from "@/types/cart";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

const LAST_ORDER_KEY = "implants-last-order";

function CheckoutPage() {
  const { items, subtotalInr, clearCart } = useCart();
  const navigate = useNavigate();
  const createOrderFn = useServerFn(createRazorpayOrder);
  const verifyPaymentFn = useServerFn(verifyRazorpayPayment);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "Uttar Pradesh",
    pincode: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const shipping = items.length > 0 ? SHIPPING_FLAT_INR : 0;
  const total = subtotalInr + shipping;

  if (items.length === 0) {
    return (
      <SiteShell>
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
          <p className="font-editorial text-3xl">Your bag is empty.</p>
          <Link to="/shop" className="btn-ghost mt-8">
            Shop planters
          </Link>
        </section>
      </SiteShell>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload: CheckoutPayload = { ...form, items };

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) throw new Error("Could not load payment gateway. Check your connection.");

      const order = await createOrderFn({ data: payload });

      if (!window.Razorpay) throw new Error("Payment gateway unavailable");

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amountPaise,
        currency: order.currency,
        name: BRAND.name,
        description: "Ceramic planters & objects",
        order_id: order.razorpayOrderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#3d3a36" },
        handler: async (response) => {
          try {
            const verified = await verifyPaymentFn({
              data: {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                checkout: payload,
              },
            });

            const saved: VerifiedOrder = {
              orderId: verified.orderId,
              orderNumber: verified.orderNumber,
              totalInr: verified.totalInr,
              customerName: verified.customerName,
              customerEmail: verified.customerEmail,
              items: verified.items,
            };

            sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(saved));
            clearCart();
            navigate({ to: "/order/success" });
          } catch (verifyErr) {
            setError(verifyErr instanceof Error ? verifyErr.message : "Verification failed");
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      rzp.on("payment.failed", (response) => {
        setError(formatPaymentError(response.error.description));
        setLoading(false);
      });

      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  };

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <SiteShell>
      <section className="section-y px-5 pt-28 md:px-10 md:pt-36">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.24em] text-charcoal/55 uppercase">Checkout</p>
            <h1 className="font-editorial mt-3 text-4xl text-charcoal md:text-5xl">Almost yours.</h1>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" value={form.name} onChange={(v) => update("name", v)} required />
                <Field label="Phone" value={form.phone} onChange={(v) => update("phone", v)} required />
              </div>
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => update("email", v)}
                required
              />
              <Field label="Address line 1" value={form.line1} onChange={(v) => update("line1", v)} required />
              <Field label="Address line 2 (optional)" value={form.line2} onChange={(v) => update("line2", v)} />
              <div className="grid gap-5 sm:grid-cols-3">
                <Field label="City" value={form.city} onChange={(v) => update("city", v)} required />
                <Field label="State" value={form.state} onChange={(v) => update("state", v)} required />
                <Field label="PIN code" value={form.pincode} onChange={(v) => update("pincode", v)} required />
              </div>

              {error && (
                <p className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-luxury w-full sm:w-auto" disabled={loading}>
                {loading ? "Processing…" : `Pay ${formatINR(total)}`}
                {!loading && <span aria-hidden>→</span>}
              </button>
              <p className="text-[11px] text-charcoal/45">
                Secure payment via Razorpay · Indian cards & UPI only · Prepaid · {BRAND.gstNote}
              </p>
            </form>
          </div>

          <aside className="lg:col-span-2">
            <div className="rounded-lg border border-hairline bg-stone/30 p-5 md:p-6">
              <h2 className="text-[11px] tracking-[0.22em] text-charcoal/55 uppercase">Order summary</h2>
              <ul className="mt-5 space-y-4">
                {items.map((item) => (
                  <li key={item.productId} className="flex justify-between gap-4 text-sm">
                    <span className="text-charcoal">
                      {item.name} <span className="text-charcoal/45">× {item.quantity}</span>
                    </span>
                    <span className="shrink-0">{formatINR(item.priceInr * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-2 border-t border-hairline pt-4 text-sm">
                <div className="flex justify-between text-charcoal/65">
                  <dt>Subtotal</dt>
                  <dd>{formatINR(subtotalInr)}</dd>
                </div>
                <div className="flex justify-between text-charcoal/65">
                  <dt>Shipping</dt>
                  <dd>{formatINR(shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-hairline pt-3 font-medium text-charcoal">
                  <dt>Total</dt>
                  <dd className="font-editorial text-xl">{formatINR(total)}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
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
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-b border-hairline bg-transparent py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-charcoal"
      />
    </label>
  );
}
