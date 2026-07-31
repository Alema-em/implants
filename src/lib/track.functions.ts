import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { formatOrderNumber } from "@/types/order";

const trackSchema = z
  .object({
    orderNumber: z.string().min(3),
    email: z.string().email().optional(),
    phone: z.string().min(10).max(15).optional(),
  })
  .refine((data) => data.email || data.phone, {
    message: "Enter the email or phone used at checkout.",
  });

export type TrackedOrder = {
  orderNumber: string;
  status: string;
  trackingId: string | null;
  totalInr: number;
  createdAt: string;
  items: { name: string; quantity: number }[];
  shippingAddress: {
    city: string;
    state: string;
    pincode: string;
  };
};

function parseOrderNumber(input: string): number | null {
  const cleaned = input.trim().toUpperCase().replace(/^IMP-?/, "");
  const num = Number.parseInt(cleaned, 10);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export const trackOrder = createServerFn({ method: "POST" })
  .validator(trackSchema)
  .handler(async ({ data }) => {
    const orderNum = parseOrderNumber(data.orderNumber);
    if (!orderNum) {
      throw new Error("Order number not found. Use the format IMP-000001 from your confirmation email.");
    }

    const admin = getSupabaseAdmin();
    if (!admin) {
      throw new Error("Tracking is temporarily unavailable. Please contact us.");
    }

    let query = admin
      .from("orders")
      .select(
        `
        order_number,
        status,
        tracking_id,
        total_inr,
        created_at,
        customer_email,
        customer_phone,
        shipping_address,
        order_items (product_name, quantity)
      `,
      )
      .eq("order_number", orderNum)
      .in("status", ["paid", "packed", "shipped", "delivered"]);

    const { data: rows, error } = await query;
    if (error || !rows?.length) {
      throw new Error("No order found with that number. Check your details and try again.");
    }

    const order = rows[0];
    const emailMatch = data.email && order.customer_email.toLowerCase() === data.email.toLowerCase();
    const phoneMatch =
      data.phone &&
      order.customer_phone.replace(/\D/g, "").endsWith(data.phone.replace(/\D/g, "").slice(-10));

    if (!emailMatch && !phoneMatch) {
      throw new Error("Details don't match our records. Use the email or phone from checkout.");
    }

    const address = order.shipping_address as {
      city: string;
      state: string;
      pincode: string;
    };

    return {
      orderNumber: formatOrderNumber(order.order_number),
      status: order.status as string,
      trackingId: order.tracking_id as string | null,
      totalInr: order.total_inr as number,
      createdAt: order.created_at as string,
      items: (order.order_items as { product_name: string; quantity: number }[]).map((item) => ({
        name: item.product_name,
        quantity: item.quantity,
      })),
      shippingAddress: {
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      },
    } satisfies TrackedOrder;
  });
