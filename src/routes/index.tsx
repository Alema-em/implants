import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { Hero } from "@/components/home/Hero";
import { HeroLoader } from "@/components/home/HeroLoader";
import { Marquee } from "@/components/home/Marquee";
import { BrandIntro } from "@/components/home/BrandIntro";
import { Featured } from "@/components/home/Featured";
import { SectionTicker } from "@/components/home/SectionTicker";
import { Spaces } from "@/components/home/Spaces";
import { ValueProps } from "@/components/home/ValueProps";
import { Testimonials } from "@/components/home/Testimonials";
import { HomeFaq } from "@/components/home/HomeFaq";
import { Newsletter } from "@/components/home/Newsletter";
import { HomeExperienceProvider } from "@/context/home-experience-context";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <HomeExperienceProvider>
      <HeroLoader />
      <SiteShell overHero>
        <Hero />
        <Marquee />
        <BrandIntro />
        <Featured />
        <SectionTicker />
        <Spaces />
        <ValueProps />
        <Testimonials />
        <HomeFaq />
        <Newsletter />
      </SiteShell>
    </HomeExperienceProvider>
  );
}
