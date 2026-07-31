import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useState } from "react";
import { AdminOrderCard } from "@/components/admin/AdminOrderCard";
import { listAdminOrders, updateAdminOrderStatus, verifyAdminPin } from "@/lib/admin.functions";
import { BRAND } from "@/lib/brand";
import type { AdminOrder, OrderStatus } from "@/types/order";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/")({
  component: AdminPage,
  head: () => ({
    meta: [{ title: `Orders — ${BRAND.name} Admin` }],
  }),
});

const ADMIN_PIN_KEY = "implants-admin-pin";

type AdminTab = "paid" | "packed" | "shipped" | "all";

const TABS: { id: AdminTab; label: string; status?: OrderStatus }[] = [
  { id: "paid", label: "New", status: "paid" },
  { id: "packed", label: "Packed", status: "packed" },
  { id: "shipped", label: "Shipped", status: "shipped" },
  { id: "all", label: "All" },
];

function AdminPage() {
  const verifyPinFn = useServerFn(verifyAdminPin);
  const listOrdersFn = useServerFn(listAdminOrders);
  const updateStatusFn = useServerFn(updateAdminOrderStatus);

  const [pin, setPin] = useState("");
  const [storedPin, setStoredPin] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [tab, setTab] = useState<AdminTab>("paid");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem(ADMIN_PIN_KEY);
    if (saved) {
      setStoredPin(saved);
      setAuthenticated(true);
    }
  }, []);

  const loadOrders = useCallback(
    async (activePin: string, activeTab: AdminTab) => {
      setLoading(true);
      setError(null);
      try {
        const status = TABS.find((t) => t.id === activeTab)?.status;
        const result = await listOrdersFn({
          data: status ? { pin: activePin, status } : { pin: activePin },
        });
        setOrders(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load orders.");
        if (err instanceof Error && err.message.includes("Incorrect PIN")) {
          sessionStorage.removeItem(ADMIN_PIN_KEY);
          setAuthenticated(false);
          setStoredPin(null);
        }
      } finally {
        setLoading(false);
      }
    },
    [listOrdersFn],
  );

  useEffect(() => {
    if (!authenticated || !storedPin) return;
    void loadOrders(storedPin, tab);
  }, [authenticated, storedPin, tab, loadOrders]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await verifyPinFn({ data: { pin } });
      sessionStorage.setItem(ADMIN_PIN_KEY, pin);
      setStoredPin(pin);
      setAuthenticated(true);
      setPin("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_PIN_KEY);
    setAuthenticated(false);
    setStoredPin(null);
    setOrders([]);
  };

  const updateStatus = async (
    orderId: string,
    status: OrderStatus,
    trackingId?: string,
  ) => {
    if (!storedPin) return;
    setBusyOrderId(orderId);
    setError(null);
    try {
      await updateStatusFn({
        data: { pin: storedPin, orderId, status, trackingId },
      });
      await loadOrders(storedPin, tab);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update order.");
    } finally {
      setBusyOrderId(null);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-ivory px-5 py-16 text-charcoal">
        <div className="mx-auto w-full max-w-md">
          <p className="text-[11px] tracking-[0.22em] uppercase">{BRAND.name} Admin</p>
          <h1 className="font-editorial mt-3 text-4xl">Orders</h1>
          <p className="mt-3 text-sm text-charcoal/55">
            Enter your PIN to view and fulfil orders.
          </p>

          <form onSubmit={handleLogin} className="mt-10 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              autoComplete="current-password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Admin PIN"
              className="w-full rounded-full border border-hairline bg-transparent px-5 py-4 text-center text-lg tracking-[0.3em] outline-none focus:border-charcoal/30"
            />
            {error && <p className="text-center text-sm text-clay">{error}</p>}
            <button type="submit" className="btn-luxury w-full" disabled={loading || pin.length < 4}>
              {loading ? "Checking…" : "Enter"}
            </button>
          </form>

          <Link to="/" className="mt-8 block text-center text-[11px] tracking-[0.18em] uppercase text-charcoal/45">
            ← Back to store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <header className="sticky top-0 z-10 border-b border-hairline bg-ivory/95 px-5 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase">{BRAND.name}</p>
            <h1 className="font-editorial text-2xl">Orders</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="text-[11px] tracking-[0.18em] uppercase text-charcoal/45 hover:text-charcoal"
          >
            Log out
          </button>
        </div>

        <div className="mx-auto mt-4 flex max-w-2xl gap-2 overflow-x-auto pb-1">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors",
                tab === item.id
                  ? "bg-charcoal text-ivory"
                  : "border border-hairline text-charcoal/60 hover:text-charcoal",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-4 px-5 py-6">
        {error && (
          <p className="rounded-2xl border border-clay/30 bg-clay/5 px-4 py-3 text-sm text-clay">
            {error}
          </p>
        )}

        {loading ? (
          <p className="py-16 text-center text-sm text-charcoal/45">Loading orders…</p>
        ) : orders.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-editorial text-2xl text-charcoal">Nothing here yet.</p>
            <p className="mt-2 text-sm text-charcoal/50">New paid orders will show up under New.</p>
          </div>
        ) : (
          orders.map((order) => (
            <AdminOrderCard
              key={order.id}
              order={order}
              busy={busyOrderId === order.id}
              onMarkPacked={() => updateStatus(order.id, "packed")}
              onMarkShipped={(trackingId) => updateStatus(order.id, "shipped", trackingId)}
              onMarkDelivered={() => updateStatus(order.id, "delivered")}
            />
          ))
        )}
      </main>
    </div>
  );
}
