import AdvantageSection from "@/components/Home/AdvantageSection";
import HeroSection from "@/components/Home/HeroSection";
import SolutionBento from "@/components/Home/SolutionBento";

export default function Home() {
  return (
    <main className="pt-28">
      <HeroSection />
      <AdvantageSection />
      <SolutionBento />
    </main>
  );
}
