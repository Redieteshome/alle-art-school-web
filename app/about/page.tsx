import HeroSection from "../../components/about/HeroSection"
import SchoolOverview from "../../components/about/SchoolOverview"
import VisionAndMission from "../../components/about/VisionAndMission"
import Values from "../../components/about/Values"
import History from "../../components/about/History"
export default function AboutPage() {
  return (
    <main>
      <HeroSection />
      <SchoolOverview />
      <VisionAndMission />
      <Values />
      <History />
    </main>
  );
}