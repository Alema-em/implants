import { Link } from "@tanstack/react-router";
import { useCart } from "@/context/cart-context";
import { formatINR } from "@/lib/format";
import { SHIPPING_FLAT_INR } from "@/types/cart";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotalInr, count, updateQuantity, removeItem } = useCart();
  const shipping = items.length > 0 ? SHIPPING_FLAT_INR : 0;
  const total = subtotalInr + shipping;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="flex w-full flex-col border-hairline bg-ivory p-0 sm:max-w-md">
        <SheetHeader className="border-b border-hairline px-6 py-5 text-left">
          <SheetTitle className="font-editorial text-2xl tracking-tight">Your bag</SheetTitle>
          <SheetDescription className="text-[11px] tracking-[0.18em] text-charcoal/50 uppercase">
            {count} {count === 1 ? "piece" : "pieces"} · objects for living
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <p className="font-editorial text-2xl text-charcoal">Empty for now.</p>
              <p className="mt-2 max-w-[24ch] text-sm text-charcoal/55">
                Your shelf is waiting. Start with a planter you&apos;d actually stare at.
              </p>
              <Link to="/shop" onClick={closeCart} className="btn-ghost mt-8">
                Browse planters
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4 border-b border-hairline pb-5">
                  <Link
                    to="/shop/$slug"
                    params={{ slug: item.slug }}
                    onClick={closeCart}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-stone"
                  >
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to="/shop/$slug"
                      params={{ slug: item.slug }}
                      onClick={closeCart}
                      className="font-editorial text-lg leading-tight text-charcoal"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-[11px] text-charcoal/50">{formatINR(item.priceInr)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-hairline">
                        <button
                          type="button"
                          className="px-3 py-1 text-sm"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          className="px-3 py-1 text-sm"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="text-[10px] tracking-[0.16em] text-charcoal/45 uppercase hover:text-clay"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-hairline px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-charcoal/65">
                <dt>Subtotal</dt>
                <dd>{formatINR(subtotalInr)}</dd>
              </div>
              <div className="flex justify-between text-charcoal/65">
                <dt>Shipping</dt>
                <dd>{formatINR(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-hairline pt-3 font-medium text-charcoal">
                <dt>Total</dt>
                <dd className="font-editorial text-xl">{formatINR(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[10px] text-charcoal/45">GST inclusive · prepaid only</p>
            <Link to="/checkout" onClick={closeCart} className="btn-luxury mt-5 w-full">
              Checkout
              <span aria-hidden>→</span>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
