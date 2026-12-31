import { ColorSwatches } from '@/components/ColorSwatches';
import { Hero } from '@/components/Hero';
import { MarketSpecs } from '@/components/MarketSpecs';
import { NewsSection } from '@/components/NewsSection';
import { Reviews } from '@/components/Reviews';
import { Rumors } from '@/components/Rumors';
import { SiteFooter } from '@/components/SiteFooter';
import { SpecSection } from '@/components/SpecSection';
import { ThemeToggle } from '@/components/theme-toggle';
import { YoutubeSection } from '@/components/YoutubeSection';
import { car } from '@/content/car';
import { youtube } from '@/content/youtube';

export default function Home() {
  return (
    <>
      <ThemeToggle />
      <Hero car={car} />
      <main className="relative z-10 rounded-t-3xl border-t border-border bg-background shadow-[0_-20px_60px_rgba(0,0,0,0.35)]">
        <ColorSwatches colors={car.colors} />
        {car.sections.map((section) => (
          <SpecSection key={section.id} section={section} />
        ))}
        <NewsSection />
        <MarketSpecs />
        <Reviews />
        <Rumors />
        <YoutubeSection strips={youtube.strips} />
        <SiteFooter car={car} />
      </main>
    </>
  );
}
