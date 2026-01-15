import Pricing from "@/components/Pricing";
import { InfrastructureFeatureSection } from "@/components/Pricing/features";
import { CTA } from "@/components/ui/CTA";
import { TextAnimate } from "@/components/ui/TextAnimate";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing - AahrbitX Ecommerce",
  description: "The affordable ecommerce pricing modal for your needs",
};

const CTAObj = {
  title: "Have unique requirements for your business?",
  ctaLabel: "Book a Strategy Call",
  description:
    "Let's understand your business goals and define a scalable digital architecture that supports long-term growth.",
  className: "container mx-auto",
};

function PricingPage() {
  return (
    <main className="pt-16 container mx-auto px-2">
      <header className="mx-auto max-w-3xl text-center space-y-4 py-12">
        <div>
          <h1 className="relative  mx-auto text-center text-5xl line font-semibold md:text-6xl lg:text-7xl text-balance font-raleway">
            <TextAnimate animation="slideUp" by="word" once>
              Pricing that Reflects Real Ownership
            </TextAnimate>
          </h1>
        </div>
        <p className="text-muted-foreground md:text-md leading-relaxed text-default-700 text-sm lg:text-medium text-pretty">
          Enterprise-grade foundations that go far beyond traditional SaaS
          platforms by leveraging dedicated Ecommerce environments.
        </p>
      </header>
      <Pricing />
      <InfrastructureFeatureSection />
      <CTA {...CTAObj} />
    </main>
  );
}

export default PricingPage;
