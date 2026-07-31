import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/brand";

type FooterLink = { label: string; to: string };

function FooterCol({ title, items }: { title: string; items: FooterLink[] }) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.3em] text-ivory/50 uppercase">{title}</p>
      <ul className="mt-4 space-y-3 text-[13px] text-ivory/80 md:mt-5 md:text-sm">
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="transition-colors hover:text-ivory">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-charcoal px-5 pt-12 pb-10 text-ivory/70 md:px-10 md:pt-16"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 2.5rem)" }}
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="border-t border-ivory/15 pt-12 md:pt-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-6 md:gap-10">
            <div className="col-span-2 md:col-span-2">
              <p className="font-editorial text-2xl tracking-[0.2em] text-ivory md:text-3xl">
                {BRAND.name}
              </p>
              <p className="mt-2 text-[11px] tracking-[0.18em] text-ivory/50 uppercase">
                {BRAND.tagline}
              </p>
              <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-ivory/60 md:mt-6 md:text-sm">
                {BRAND.descriptor}. {BRAND.nurseryCredit} in {BRAND.fullLocation}.
              </p>
              <p className="mt-4 text-[11px] text-ivory/45">{BRAND.gstNote}</p>
            </div>
            <FooterCol
              title="Shop"
              items={[
                { label: "All Planters", to: "/shop" },
                { label: "Care Guide", to: "/care" },
                { label: "Track Order", to: "/track" },
              ]}
            />
            <FooterCol
              title="Support"
              items={[
                { label: "Contact", to: "/contact" },
                { label: "FAQ", to: "/faq" },
                { label: "Feedback", to: "/feedback" },
                { label: "Shipping", to: "/shipping" },
                { label: "Returns", to: "/returns" },
              ]}
            />
            <FooterCol
              title="Legal"
              items={[
                { label: "Terms", to: "/terms" },
                { label: "Privacy", to: "/privacy" },
              ]}
            />
            <div>
              <p className="text-[10px] tracking-[0.3em] text-ivory/50 uppercase">Studio</p>
              <ul className="mt-4 space-y-3 text-[13px] text-ivory/80 md:mt-5 md:text-sm">
                <li>
                  <a href="/#story" className="transition-colors hover:text-ivory">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="/#spaces" className="transition-colors hover:text-ivory">
                    Spaces
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-ivory/15 pt-6 text-[10px] tracking-[0.2em] uppercase md:mt-20 md:flex-row md:items-center md:pt-8 md:text-[11px]">
            <p>
              © {new Date().getFullYear()} {BRAND.name} — {BRAND.location}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={`https://instagram.com/${BRAND.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ivory"
              >
                Instagram
              </a>
              <a
                href={`https://pinterest.com/${BRAND.pinterest}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ivory"
              >
                Pinterest
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
