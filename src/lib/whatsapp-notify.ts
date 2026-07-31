import { formatINR } from "@/lib/format";
import { formatOrderNumber, type AdminOrder } from "@/types/order";

type NotifyOrder = Pick<
  AdminOrder,
  | "orderNumber"
  | "customerName"
  | "customerPhone"
  | "totalInr"
  | "shippingAddress"
  | "items"
>;

export function formatNewOrderWhatsAppMessage(order: NotifyOrder): string {
  const lines = order.items.map((item) => `${item.productName} × ${item.quantity}`);
  const address = order.shippingAddress;
  const addressLine = [address.line1, address.line2, `${address.city}, ${address.state} ${address.pincode}`]
    .filter(Boolean)
    .join("\n");

  return [
    `NEW ORDER — ${order.orderNumber}`,
    "",
    ...lines,
    "",
    `Total: ${formatINR(order.totalInr)}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.customerPhone}`,
    "",
    "Ship to:",
    addressLine,
  ].join("\n");
}

export function buildWhatsAppShareUrl(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export async function sendWhatsAppNotification(text: string): Promise<boolean> {
  const phone = process.env.ADMIN_WHATSAPP_PHONE;
  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!phone || !apiKey) return false;

  try {
    const url = new URL("https://api.callmebot.com/whatsapp.php");
    url.searchParams.set("phone", phone.replace(/\D/g, ""));
    url.searchParams.set("text", text);
    url.searchParams.set("apikey", apiKey);

    const response = await fetch(url);
    return response.ok;
  } catch (error) {
    console.warn("[whatsapp] notify failed:", error);
    return false;
  }
}

export function toAdminOrderFromDb(
  row: {
    id: string;
    order_number: number;
    status: string;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    shipping_address: NotifyOrder["shippingAddress"];
    subtotal_inr: number;
    shipping_inr: number;
    total_inr: number;
    tracking_id: string | null;
    created_at: string;
    order_items: Array<{
      id: string;
      product_name: string;
      product_sku: string;
      quantity: number;
      unit_price_inr: number;
      line_total_inr: number;
    }>;
  },
): AdminOrder {
  return {
    id: row.id,
    orderNumber: formatOrderNumber(row.order_number),
    status: row.status as AdminOrder["status"],
    customerName: row.customer_name,
    customerEmail: row.customer_email,
    customerPhone: row.customer_phone,
    shippingAddress: row.shipping_address,
    subtotalInr: row.subtotal_inr,
    shippingInr: row.shipping_inr,
    totalInr: row.total_inr,
    trackingId: row.tracking_id,
    createdAt: row.created_at,
    items: row.order_items.map((item) => ({
      id: item.id,
      productName: item.product_name,
      productSku: item.product_sku,
      quantity: item.quantity,
      unitPriceInr: item.unit_price_inr,
      lineTotalInr: item.line_total_inr,
    })),
  };
}
