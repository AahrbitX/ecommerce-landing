import HeroSection from "@/components/Home/HeroSection";
import ChartsSection from "@/components/Home/ChartsSection";
import AdvantageSection from "@/components/Home/AdvantageSection";
import BusinessSolutionGrid from "@/components/Home/SolutionBento";
import ComparisonSection from "@/components/Home/ComparisonSection";

export default function Home() {
  return (
    <main className="pt-28">
      <HeroSection />
      <AdvantageSection />
      <ChartsSection />
      <BusinessSolutionGrid />
      <ComparisonSection />
    </main>
  );
}
