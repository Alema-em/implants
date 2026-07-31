import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";

type PolicyPageProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
  related?: { label: string; to: string }[];
};

export function PolicyPage({ eyebrow, title, children, related }: PolicyPageProps) {
  return (
    <SiteShell>
      <section className="px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="font-editorial mt-3 text-[2rem] leading-[1.05] text-charcoal md:mt-4 md:text-5xl">
            {title}
          </h1>
          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-charcoal/65 md:text-base">
            {children}
          </div>

          {related && related.length > 0 && (
            <div className="mt-12 border-t border-hairline pt-8">
              <p className="text-[11px] tracking-[0.2em] text-charcoal/45 uppercase">Related</p>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-sm text-charcoal transition-colors hover:text-clay">
                      {item.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link to="/" className="btn-ghost mt-10 inline-flex">
            Return home
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="font-editorial text-xl text-charcoal md:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  );
}

function PolicyP({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

PolicyPage.Section = PolicySection;
PolicyPage.P = PolicyP;
