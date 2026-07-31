import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import { useOptionalHomeExperience } from "@/context/home-experience-context";
import { MobileMenu } from "./MobileMenu";

type NavProps = {
  scrolled: boolean;
  overHero?: boolean;
};

export function Nav({ scrolled, overHero = false }: NavProps) {
  const [open, setOpen] = useState(false);
  const { count, openCart } = useCart();
  const homeExperience = useOptionalHomeExperience();
  const solid = scrolled || open;
  const onDarkHero = overHero && !solid;
  const navHidden = overHero && homeExperience && !homeExperience.heroRevealed;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          navHidden ? "pointer-events-none opacity-0" : "opacity-100",
          solid
            ? "border-b border-hairline bg-background/95 backdrop-blur-xl shadow-[0_1px_0_oklch(0.82_0.014_78/0.4)]"
            : onDarkHero
              ? "border-b border-ivory/10 bg-charcoal/20 backdrop-blur-md"
              : "border-b border-hairline/60 bg-background/95 backdrop-blur-md",
        )}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="nav-bar mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 md:px-10">
          {/* Left */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={cn(
                "nav-link flex min-h-11 items-center gap-2.5",
                onDarkHero ? "text-ivory" : "text-charcoal",
              )}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <span className="flex flex-col gap-[5px]" aria-hidden>
                <span className={cn("h-[1.5px] w-[18px]", onDarkHero ? "bg-ivory" : "bg-charcoal")} />
                <span className={cn("h-[1.5px] w-[18px]", onDarkHero ? "bg-ivory" : "bg-charcoal")} />
              </span>
              <span className="text-[11px] tracking-[0.22em] uppercase">Menu</span>
            </button>
          </div>

          {/* Center logo */}
          <Link
            to="/"
            className={cn(
              "font-editorial text-center text-[15px] tracking-[0.28em] md:text-xl md:tracking-[0.32em]",
              onDarkHero ? "text-ivory" : "text-charcoal",
            )}
            aria-label={`${BRAND.name} home`}
          >
            {BRAND.name}
          </Link>

          {/* Right */}
          <div className="flex items-center justify-end gap-4 md:gap-6">
            <Link
              to="/shop"
              className={cn(
                "nav-link text-[11px] tracking-[0.22em] uppercase",
                onDarkHero ? "text-ivory" : "text-charcoal",
              )}
            >
              Shop
            </Link>
            <button
              type="button"
              aria-label="Shopping bag"
              onClick={openCart}
              className={cn(
                "nav-link flex min-h-11 items-center gap-1.5 px-1 text-[11px] tracking-[0.22em] uppercase",
                onDarkHero ? "text-ivory" : "text-charcoal",
              )}
            >
              Bag
              <span className={cn("tabular-nums", onDarkHero ? "text-ivory/60" : "text-charcoal/50")}>
                ({count})
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
