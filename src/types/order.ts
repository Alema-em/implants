export type OrderStatus =
  | "pending"
  | "paid"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type ShippingAddress = {
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  pincode: string;
};

export type OrderLineItem = {
  id: string;
  productName: string;
  productSku: string;
  quantity: number;
  unitPriceInr: number;
  lineTotalInr: number;
};

export type AdminOrder = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  trackingId: string | null;
  createdAt: string;
  items: OrderLineItem[];
};

export function formatOrderNumber(orderNumber: number): string {
  return `IMP-${String(orderNumber).padStart(6, "0")}`;
}
