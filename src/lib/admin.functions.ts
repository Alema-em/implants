import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { toAdminOrderFromDb } from "@/lib/whatsapp-notify";
import type { OrderStatus } from "@/types/order";

const pinSchema = z.object({
  pin: z.string().min(4).max(12),
});

const orderStatusSchema = z.enum(["paid", "packed", "shipped", "delivered", "cancelled"]);

function assertAdminPin(pin: string) {
  const expected = process.env.ADMIN_PIN;
  if (!expected) {
    throw new Error("Admin is not configured. Add ADMIN_PIN to your environment.");
  }
  if (pin !== expected) {
    throw new Error("Incorrect PIN.");
  }
}

const orderSelect = `
  id,
  order_number,
  status,
  customer_name,
  customer_email,
  customer_phone,
  shipping_address,
  subtotal_inr,
  shipping_inr,
  total_inr,
  tracking_id,
  created_at,
  order_items (
    id,
    product_name,
    product_sku,
    quantity,
    unit_price_inr,
    line_total_inr
  )
`;

export const verifyAdminPin = createServerFn({ method: "POST" })
  .validator(pinSchema)
  .handler(async ({ data }) => {
    assertAdminPin(data.pin);
    return { ok: true as const };
  });

export const listAdminOrders = createServerFn({ method: "POST" })
  .validator(
    pinSchema.extend({
      status: orderStatusSchema.optional(),
    }),
  )
  .handler(async ({ data }) => {
    assertAdminPin(data.pin);

    const admin = getSupabaseAdmin();
    if (!admin) {
      throw new Error("Database is not configured.");
    }

    let query = admin
      .from("orders")
      .select(orderSelect)
      .in("status", ["paid", "packed", "shipped", "delivered"])
      .order("created_at", { ascending: false });

    if (data.status) {
      query = query.eq("status", data.status);
    }

    const { data: rows, error } = await query;
    if (error) {
      throw new Error(error.message);
    }

    return (rows ?? []).map((row) => toAdminOrderFromDb(row));
  });

export const updateAdminOrderStatus = createServerFn({ method: "POST" })
  .validator(
    pinSchema.extend({
      orderId: z.string().uuid(),
      status: orderStatusSchema,
      trackingId: z.string().max(120).optional(),
    }),
  )
  .handler(async ({ data }) => {
    assertAdminPin(data.pin);

    const admin = getSupabaseAdmin();
    if (!admin) {
      throw new Error("Database is not configured.");
    }

    const payload: { status: OrderStatus; tracking_id?: string | null } = {
      status: data.status,
    };

    if (data.status === "shipped" && data.trackingId?.trim()) {
      payload.tracking_id = data.trackingId.trim();
    }

    const { data: row, error } = await admin
      .from("orders")
      .update(payload)
      .eq("id", data.orderId)
      .select(orderSelect)
      .single();

    if (error || !row) {
      throw new Error(error?.message ?? "Order not found.");
    }

    return toAdminOrderFromDb(row);
  });
