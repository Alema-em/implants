import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const feedbackSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  orderNumber: z.string().optional(),
  rating: z.number().int().min(1).max(5),
  message: z.string().min(10).max(2000),
});

export const submitFeedback = createServerFn({ method: "POST" })
  .validator(feedbackSchema)
  .handler(async ({ data }) => {
    const admin = getSupabaseAdmin();
    if (!admin) {
      throw new Error("We couldn't save your feedback right now. Please email us directly.");
    }

    const { error } = await admin.from("feedback").insert({
      name: data.name,
      email: data.email,
      order_number: data.orderNumber?.trim() || null,
      rating: data.rating,
      message: data.message,
    });

    if (error) {
      console.error("[feedback] insert failed:", error.message);
      throw new Error("Something went wrong. Please try again or contact us directly.");
    }

    return { ok: true as const };
  });
