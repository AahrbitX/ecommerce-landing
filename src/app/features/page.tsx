import { CTA } from "@/components/ui/CTA";
import FeatureHeader from "@/components/Features/FeatureHeader";
import { FeatureArchitecture } from "@/components/Features/FeatureArchitecture";
import FeatureTechStack from "@/components/Features/FeatureTechStack";

const CTAObj = {
  title: "Need custom features tailored to your business?",
  ctaLabel: "Discuss Your Requirements",
  description:
    "Let's review your specific technical and operational needs with right solution for your scale.",
  className: "container mx-auto",
};

function FeaturesPage() {
  return (
    <main className="container mx-auto pt-28">
      <FeatureHeader />
      <FeatureArchitecture />

      <FeatureTechStack />

      <section className="px-4 my-6">
        <CTA {...CTAObj} />
      </section>
    </main>
  );
}

export default FeaturesPage;
