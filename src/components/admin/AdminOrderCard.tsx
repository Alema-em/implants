import { useState } from "react";
import { formatINR } from "@/lib/format";
import { buildWhatsAppShareUrl, formatNewOrderWhatsAppMessage } from "@/lib/whatsapp-notify";
import type { AdminOrder, OrderStatus } from "@/types/order";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "Pending",
  paid: "New",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

type AdminOrderCardProps = {
  order: AdminOrder;
  busy: boolean;
  onMarkPacked: () => void;
  onMarkShipped: (trackingId: string) => void;
  onMarkDelivered: () => void;
  whatsappPhone?: string;
};

export function AdminOrderCard({
  order,
  busy,
  onMarkPacked,
  onMarkShipped,
  onMarkDelivered,
  whatsappPhone,
}: AdminOrderCardProps) {
  const address = order.shippingAddress;
  const message = formatNewOrderWhatsAppMessage(order);
  const whatsappUrl = whatsappPhone ? buildWhatsAppShareUrl(whatsappPhone, message) : null;

  return (
    <article className="rounded-2xl border border-hairline bg-ivory p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-editorial text-xl text-charcoal">{order.orderNumber}</p>
          <p className="mt-1 text-[11px] tracking-[0.16em] text-charcoal/45 uppercase">
            {new Date(order.createdAt).toLocaleString("en-IN", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <span
          className={cn(
            "rounded-full px-3 py-1 text-[10px] tracking-[0.18em] uppercase",
            order.status === "paid" && "bg-clay/15 text-clay",
            order.status === "packed" && "bg-charcoal/8 text-charcoal",
            order.status === "shipped" && "bg-charcoal text-ivory",
            order.status === "delivered" && "bg-charcoal/12 text-charcoal/70",
          )}
        >
          {STATUS_LABEL[order.status]}
        </span>
      </div>

      <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-sm text-charcoal/75">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-3">
            <span>
              {item.productName} × {item.quantity}
            </span>
            <span className="shrink-0">{formatINR(item.lineTotalInr)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-between border-t border-hairline pt-4 text-sm">
        <span className="text-charcoal/55">Total</span>
        <span className="font-editorial text-lg text-charcoal">{formatINR(order.totalInr)}</span>
      </div>

      <div className="mt-4 space-y-1 text-sm text-charcoal/70">
        <p className="font-medium text-charcoal">{order.customerName}</p>
        <p>
          <a href={`tel:${order.customerPhone}`} className="hover:text-clay">
            {order.customerPhone}
          </a>
        </p>
        <p className="text-charcoal/55">{order.customerEmail}</p>
        <p className="pt-2 leading-relaxed">
          {address.line1}
          {address.line2 ? `, ${address.line2}` : ""}
          <br />
          {address.city}, {address.state} {address.pincode}
        </p>
        {order.trackingId && (
          <p className="pt-2 text-[11px] tracking-[0.14em] text-charcoal/55 uppercase">
            Tracking: {order.trackingId}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-2">
        {order.status === "paid" && (
          <button type="button" className="btn-luxury w-full" disabled={busy} onClick={onMarkPacked}>
            Mark packed
          </button>
        )}
        {order.status === "packed" && <ShipForm busy={busy} onSubmit={onMarkShipped} />}
        {order.status === "shipped" && (
          <button
            type="button"
            className="btn-ghost w-full"
            disabled={busy}
            onClick={onMarkDelivered}
          >
            Mark delivered
          </button>
        )}
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost w-full text-center"
          >
            Share on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}

function ShipForm({ busy, onSubmit }: { busy: boolean; onSubmit: (trackingId: string) => void }) {
  const [trackingId, setTrackingId] = useState("");

  return (
    <div className="space-y-2">
      <input
        type="text"
        value={trackingId}
        onChange={(e) => setTrackingId(e.target.value)}
        placeholder="Tracking ID (optional)"
        className="w-full rounded-full border border-hairline bg-transparent px-4 py-3 text-sm outline-none focus:border-charcoal/30"
      />
      <button
        type="button"
        className="btn-luxury w-full"
        disabled={busy}
        onClick={() => onSubmit(trackingId)}
      >
        Mark shipped
      </button>
    </div>
  );
}
