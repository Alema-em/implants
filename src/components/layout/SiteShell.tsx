import { useEffect, useState, type ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

type SiteShellProps = {
  children: ReactNode;
  overHero?: boolean;
};

export function SiteShell({ children, overHero = false }: SiteShellProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav scrolled={scrolled} overHero={overHero} />
      {children}
      <Footer />
    </div>
  );
}
