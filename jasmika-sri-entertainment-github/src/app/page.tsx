import { HeroSection } from "@/sections/HeroSection";
import { SelectedWorksSection } from "@/sections/SelectedWorksSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { HorizontalShowcaseSection } from "@/sections/HorizontalShowcaseSection";
import { BrandStatementSection } from "@/sections/BrandStatementSection";
import { getFeaturedWorks, getPhotos, getVideos } from "@/lib/assets";

export default function HomePage() {
  const featuredWorks = getFeaturedWorks();
  const photos = getPhotos();
  const videos = getVideos();

  const ambientBackdrop =
    photos.find((p) => p.categorySlug === "cinematic")?.src ??
    photos[0]?.src ??
    null;

  const showcaseItems = [...videos, ...photos].slice(0, 8);

  return (
    <>
      <HeroSection ambientBackdropSrc={ambientBackdrop} />
      <SelectedWorksSection works={featuredWorks} />
      <ServicesSection />
      <HorizontalShowcaseSection items={showcaseItems} />
      <BrandStatementSection />
    </>
  );
}
