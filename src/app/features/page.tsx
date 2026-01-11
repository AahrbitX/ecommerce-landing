import { CTA } from "@/components/ui/CTA";
import FeatureHeader from "@/components/Features/FeatureHeader";
import { FeatureArchitecture } from "@/components/Features/FeatureArchitecture";

const CTAObj = {
  title: "Need custom features tailored to your business?",
  ctaLabel: "Discuss Your Requirements",
  description:
    "Let's review your specific technical and operational needs and design the right solution for your scale.",
  className: "container mx-auto",
};

function FeaturesPage() {
  return (
    <main className="container mx-auto pt-28">
      <FeatureHeader />
      <FeatureArchitecture />
      <CTA {...CTAObj} />
    </main>
  );
}

export default FeaturesPage;
