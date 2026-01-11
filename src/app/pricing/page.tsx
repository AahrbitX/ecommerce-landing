import { CTA } from "@/components/ui/CTA";

const CTAObj = {
  title: "Have unique requirements for your business?",
  ctaLabel: "Book a Strategy Call",
  description:
    "Let's understand your business goals and define a scalable digital architecture that supports long-term growth.",
  className: "container mx-auto",
};

function PricingPage() {
  return (
    <main className="pt-24 container mx-auto">
      <CTA {...CTAObj} />
    </main>
  );
}

export default PricingPage;
