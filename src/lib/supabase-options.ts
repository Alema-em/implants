import type { SupabaseClientOptions } from "@supabase/supabase-js";

/** Node 20 SSR needs `ws` for Supabase's realtime client bootstrap (we don't use live subscriptions). */
export async function getSupabaseClientOptions(): Promise<SupabaseClientOptions> {
  if (!import.meta.env.SSR) return {};

  const ws = (await import("ws")).default;
  return {
    auth: { persistSession: false, autoRefreshToken: false },
    realtime: { transport: ws },
  };
}
