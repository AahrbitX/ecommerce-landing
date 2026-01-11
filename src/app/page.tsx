import HeroSection from "@/components/Home/HeroSection";
import AdvantageSection from "@/components/Home/AdvantageSection";
import ComparisonSection from "@/components/Home/ComparisonSection";
import BusinessSolutionGrid from "@/components/Home/SolutionBento";

export default function Home() {
  return (
    <main className="pt-28">
      <HeroSection />
      <AdvantageSection />
      <BusinessSolutionGrid />
      <ComparisonSection />
    </main>
  );
}
