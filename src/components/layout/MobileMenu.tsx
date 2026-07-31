import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { BRAND } from "@/lib/brand";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

const menuItems = [
  { label: "Home", to: "/" as const },
  { label: "Planters", to: "/shop" as const },
  { label: "Track order", to: "/track" as const },
  { label: "Our Story", href: "/#story" },
  { label: "Contact", to: "/contact" as const },
];

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] bg-ivory"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="nav-bar flex items-center justify-between border-b border-hairline px-5 md:px-10">
        <span className="text-[11px] tracking-[0.22em] text-charcoal/60 uppercase">Index</span>
        <button
          type="button"
          onClick={onClose}
          className="flex min-h-11 min-w-11 items-center justify-end text-[11px] tracking-[0.22em] text-charcoal uppercase"
        >
          Close
        </button>
      </div>

      <nav className="flex flex-col gap-1 px-5 pt-8 pb-32 md:gap-2 md:px-16 md:pt-12">
        {menuItems.map((item, i) => {
          const className =
            "group flex items-baseline gap-4 border-b border-hairline py-5 text-charcoal transition-colors hover:text-clay md:py-6";
          const index = (
            <span className="w-6 shrink-0 text-[10px] tracking-[0.25em] text-charcoal/40 tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
          );
          const label = (
            <span className="font-editorial text-[2rem] leading-none md:text-6xl">{item.label}</span>
          );

          return "to" in item ? (
            <Link key={item.label} to={item.to} onClick={onClose} className={className}>
              {index}
              {label}
            </Link>
          ) : (
            <a key={item.label} href={item.href} onClick={onClose} className={className}>
              {index}
              {label}
            </a>
          );
        })}
      </nav>

      <div
        className="absolute inset-x-0 bottom-0 border-t border-hairline bg-ivory px-5 py-6 md:px-16"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1.5rem)" }}
      >
        <p className="max-w-sm text-xs leading-relaxed text-charcoal/55">
          {BRAND.descriptor}. {BRAND.nurseryCredit}.
        </p>
        <div className="mt-4 flex gap-5 text-[11px] tracking-[0.22em] text-charcoal uppercase">
          <a
            href={`https://instagram.com/${BRAND.instagram}`}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-clay"
          >
            Instagram
          </a>
          <a
            href={`https://pinterest.com/${BRAND.pinterest}`}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-clay"
          >
            Pinterest
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
