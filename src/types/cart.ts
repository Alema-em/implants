export const SHIPPING_FLAT_INR = 149;

export type CartItem = {
  productId: string;
  slug: string;
  sku: string;
  name: string;
  priceInr: number;
  image: string;
  quantity: number;
};

export type ShippingAddress = {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type CheckoutPayload = ShippingAddress & {
  items: CartItem[];
};

export type VerifiedOrder = {
  orderId: string;
  orderNumber: string;
  totalInr: number;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
};
