import { createHmac, randomUUID } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import Razorpay from "razorpay";
import { z } from "zod";
import { SHIPPING_FLAT_INR } from "@/types/cart";
import { formatOrderNumber } from "@/types/order";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { formatNewOrderWhatsAppMessage, sendWhatsAppNotification } from "@/lib/whatsapp-notify";

const cartItemSchema = z.object({
  productId: z.string(),
  slug: z.string(),
  sku: z.string(),
  name: z.string(),
  priceInr: z.number().positive(),
  image: z.string(),
  quantity: z.number().int().min(1),
});

export const checkoutSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  line1: z.string().min(3),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().length(6),
  items: z.array(cartItemSchema).min(1),
});

function getRazorpayKeys() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error(
      "Payments are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your server environment.",
    );
  }
  return { keyId, keySecret };
}

function calcTotals(items: z.infer<typeof cartItemSchema>[]) {
  const subtotalInr = items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0);
  const shippingInr = SHIPPING_FLAT_INR;
  const totalInr = subtotalInr + shippingInr;
  return { subtotalInr, shippingInr, totalInr };
}

async function persistPaidOrder(
  data: z.infer<typeof checkoutSchema>,
  payment: { razorpay_order_id: string; razorpay_payment_id: string },
) {
  const admin = getSupabaseAdmin();
  if (!admin) return null;

  const { subtotalInr, shippingInr, totalInr } = calcTotals(data.items);

  const { data: order, error: orderError } = await admin
    .from("orders")
    .insert({
      status: "paid",
      customer_name: data.name,
      customer_email: data.email,
      customer_phone: data.phone,
      shipping_address: {
        line1: data.line1,
        line2: data.line2 ?? null,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
      },
      subtotal_inr: subtotalInr,
      shipping_inr: shippingInr,
      total_inr: totalInr,
      razorpay_order_id: payment.razorpay_order_id,
      razorpay_payment_id: payment.razorpay_payment_id,
    })
    .select("id, order_number")
    .single();

  if (orderError || !order) {
    console.error("[supabase] order insert failed:", orderError?.message);
    return null;
  }

  const lineItems = data.items.map((item) => ({
    order_id: order.id,
    product_id: item.productId,
    product_name: item.name,
    product_sku: item.sku,
    quantity: item.quantity,
    unit_price_inr: item.priceInr,
    line_total_inr: item.priceInr * item.quantity,
  }));

  const { error: itemsError } = await admin.from("order_items").insert(lineItems);
  if (itemsError) {
    console.error("[supabase] order_items insert failed:", itemsError.message);
  }

  for (const item of data.items) {
    const { data: product } = await admin
      .from("products")
      .select("stock_quantity")
      .eq("id", item.productId)
      .maybeSingle();

    if (product) {
      await admin
        .from("products")
        .update({ stock_quantity: Math.max(0, product.stock_quantity - item.quantity) })
        .eq("id", item.productId);
    }
  }

  const orderNumber = formatOrderNumber(order.order_number);
  const message = formatNewOrderWhatsAppMessage({
    orderNumber,
    customerName: data.name,
    customerPhone: data.phone,
    totalInr,
    shippingAddress: {
      line1: data.line1,
      line2: data.line2 ?? null,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
    },
    items: data.items.map((item) => ({
      id: item.productId,
      productName: item.name,
      productSku: item.sku,
      quantity: item.quantity,
      unitPriceInr: item.priceInr,
      lineTotalInr: item.priceInr * item.quantity,
    })),
  });
  await sendWhatsAppNotification(message);

  return order;
}

export const createRazorpayOrder = createServerFn({ method: "POST" })
  .validator(checkoutSchema)
  .handler(async ({ data }) => {
    const { keyId, keySecret } = getRazorpayKeys();
    const { subtotalInr, shippingInr, totalInr } = calcTotals(data.items);
    const amountPaise = totalInr * 100;

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const receipt = `implants_${Date.now()}`;

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes: {
        customer_name: data.name,
        customer_email: data.email,
        customer_phone: data.phone,
        pincode: data.pincode,
      },
    });

    return {
      keyId,
      razorpayOrderId: order.id,
      amountPaise,
      currency: "INR",
      receipt,
      subtotalInr,
      shippingInr,
      totalInr,
    };
  });

export const verifyRazorpayPayment = createServerFn({ method: "POST" })
  .validator(
    z.object({
      razorpay_order_id: z.string(),
      razorpay_payment_id: z.string(),
      razorpay_signature: z.string(),
      checkout: checkoutSchema,
    }),
  )
  .handler(async ({ data }) => {
    const { keySecret } = getRazorpayKeys();

    const expected = createHmac("sha256", keySecret)
      .update(`${data.razorpay_order_id}|${data.razorpay_payment_id}`)
      .digest("hex");

    if (expected !== data.razorpay_signature) {
      throw new Error("Payment verification failed. Please contact support.");
    }

    const { totalInr } = calcTotals(data.checkout.items);
    const saved = await persistPaidOrder(data.checkout, {
      razorpay_order_id: data.razorpay_order_id,
      razorpay_payment_id: data.razorpay_payment_id,
    });

    const orderId = saved?.id ?? randomUUID();
    const orderNumber = saved?.order_number
      ? formatOrderNumber(saved.order_number)
      : `IMP-${Date.now().toString().slice(-8)}`;

    return {
      orderId,
      orderNumber,
      totalInr,
      customerName: data.checkout.name,
      customerEmail: data.checkout.email,
      items: data.checkout.items,
      paymentId: data.razorpay_payment_id,
    };
  });
