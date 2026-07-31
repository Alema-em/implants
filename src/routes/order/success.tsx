import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { formatINR } from "@/lib/format";
import type { VerifiedOrder } from "@/types/cart";

const LAST_ORDER_KEY = "implants-last-order";

export const Route = createFileRoute("/order/success")({
  component: OrderSuccessPage,
});

function OrderSuccessPage() {
  const [order, setOrder] = useState<VerifiedOrder | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LAST_ORDER_KEY);
      if (raw) setOrder(JSON.parse(raw) as VerifiedOrder);
    } catch {
      setOrder(null);
    }
  }, []);

  if (!order) {
    return (
      <SiteShell>
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
          <p className="font-editorial text-3xl">No order found.</p>
          <Link to="/shop" className="btn-ghost mt-8">
            Continue shopping
          </Link>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className="section-y px-5 pt-28 text-center md:px-10 md:pt-36">
        <div className="mx-auto max-w-lg">
          <span className="sticker mx-auto rotate-1">order confirmed</span>
          <h1 className="font-editorial mt-8 text-4xl text-charcoal md:text-6xl">Thank you.</h1>
          <p className="mt-4 text-sm text-charcoal/60">
            Order <span className="font-mono text-charcoal">{order.orderNumber}</span> is confirmed.
            We&apos;ll pack your objects with care in Bareilly and notify you when they ship.
          </p>

          <dl className="mt-10 space-y-3 border-y border-hairline py-8 text-left text-sm">
            {order.items.map((item) => (
              <div key={item.productId} className="flex justify-between gap-4">
                <dt className="text-charcoal">
                  {item.name} × {item.quantity}
                </dt>
                <dd>{formatINR(item.priceInr * item.quantity)}</dd>
              </div>
            ))}
            <div className="flex justify-between border-t border-hairline pt-4 font-medium text-charcoal">
              <dt>Total paid</dt>
              <dd className="font-editorial text-xl">{formatINR(order.totalInr)}</dd>
            </div>
          </dl>

          <p className="text-[11px] text-charcoal/45">
            Confirmation sent to {order.customerEmail}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <Link to="/track" className="btn-luxury">
              Track your order
            </Link>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/shop" className="btn-ghost">
                Keep browsing
              </Link>
              <Link to="/feedback" className="btn-ghost">
                Leave feedback
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
