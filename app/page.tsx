'use client'
import HeroSection from "./../components/home/HeroSection";
import AboutSection from "./../components/home/AboutSection";
import StatsBar from "../components/home/StatsBar";
import Programs from "../components/home/Programs";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import NewsSection from "@/components/home/NewsSection";
import PartnersSection from "@/components/home/Partners";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <StatsBar />
      <AboutSection />
      <Programs />
      <FeaturedProjects />
      <NewsSection />
      <PartnersSection />
    </main>
  );
}