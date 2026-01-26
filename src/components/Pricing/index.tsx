"use client";

import { Icon } from "@iconify/react";
import { Button, Card, CardBody, CardHeader, Chip, cn } from "@heroui/react";
import { SparklesText } from "../ui/SparkleText";

type PlanTier = "gold" | "platinum";

type Plan = {
  tier: PlanTier;
  title: string;
  badge: string;
  price: string;
  setupFee: string;
  cta: string;
  tagline: string;
  sparkleColors?: {
    first: string;
    second: string;
  };
  highlights: string[];
  features: string[];
};

const plans: Plan[] = [
  {
    tier: "gold",
    title: "Gold Business",
    badge: "Managed Dedicated",
    price: "₹4,999",
    setupFee: "Custom based on addons",
    cta: "Start Scaling",
    tagline: "Reliable infrastructure for growing businesses",
    highlights: [
      "Dedicated VPS per business",
      "Isolated backend & services",
      "Custom Next.js storefront",
    ],
    features: [
      "Standard observability metrics",
      "Transactional email setup",
      "Excel-based initial data seeding",
      "Email support (business hours)",
      "SEO-ready storefront",
    ],
  },
  {
    tier: "platinum",
    title: "Platinum Native",
    sparkleColors: {
      first: "#A5CCFF", // Soft Platinum Blue
      second: "#38BDF8", // Sky Blue (For that high-tech shimmer)
    },
    badge: "Priority & Custom",
    price: "₹7,999",
    setupFee: "Custom based on addons",
    cta: "Go Enterprise",
    tagline: "High-performance commerce with custom logic",
    highlights: [
      "High-performance dedicated VPS",
      "Custom Saleor business logic",
      "Priority support & escalation",
    ],
    features: [
      "Advanced observability & alerts",
      "Native CRM & ERP integration",
      "Multi-channel pricing & inventory",
      "Advanced fraud & checkout rules",
      "Custom invoice & email templates",
    ],
  },
];

export default function PricingSection() {
  return (
    <section aria-labelledby="pricing-heading" className="mx-auto max-w-6xl ">
      <h2 id="pricing-heading" className="sr-only">
        Pricing plans
      </h2>

      <div role="list" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {plans.map((plan) => (
          <PricingCard key={plan.tier} plan={plan} />
        ))}
      </div>
    </section>
  );
}

function PricingCard({ plan }: { plan: Plan }) {
  const isPlatinum = plan.tier === "platinum";
  const headingId = `${plan.tier}-title`;
  const priceId = `${plan.tier}-price`;

  return (
    <article role="listitem" aria-labelledby={headingId}>
      <Card
        className={cn(
          "relative overflow-hidden rounded-[28px] border-none shadow-2xl",
          isPlatinum
            ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white"
            : "bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500 text-black",
        )}
      >
        <CardHeader className="p-8 flex flex-col gap-6">
          <header className="flex items-center justify-between w-full">
            <Chip
              role="status"
              aria-label={`${plan.badge} plan`}
              className={cn(
                "h-6 px-3 text-[10px] font-bold uppercase tracking-widest",
                isPlatinum
                  ? "bg-white/15 text-white"
                  : "bg-black/10 text-black/80",
              )}
            >
              {plan.badge}
            </Chip>
            <Icon
              aria-hidden="true"
              icon={isPlatinum ? "solar:crown-bold" : "solar:shield-check-bold"}
              className={cn(
                "size-7",
                isPlatinum ? "text-indigo-400" : "text-amber-600",
              )}
            />
          </header>

          <div className="text-center space-y-2">
            <h3
              id={headingId}
              className="text-4xl font-extrabold tracking-tight font-raleway"
            >
              {plan.sparkleColors ? (
                <SparklesText colors={plan.sparkleColors}>
                  {plan.title}
                </SparklesText>
              ) : (
                plan.title
              )}
            </h3>
            <p
              className={cn(
                "text-sm font-medium",
                isPlatinum ? "text-white/60" : "text-black/60",
              )}
            >
              {plan.tagline}
            </p>
          </div>
        </CardHeader>

        <CardBody className="px-8 pb-10 flex flex-col gap-10">
          <section aria-label="Key highlights">
            <ul className="space-y-4">
              {plan.highlights.map((item, index) => (
                <Highlight key={index} text={item} isPlatinum={isPlatinum} />
              ))}
            </ul>
          </section>

          <section aria-label="Included features">
            <ul className="space-y-4">
              {plan.features.map((item, index) => (
                <Feature key={index} text={item} isPlatinum={isPlatinum} />
              ))}
            </ul>
          </section>

          <section
            aria-labelledby={priceId}
            className="mt-6 pt-6 border-t border-white/10 space-y-4"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex flex-col gap-1">
                <p
                  id={priceId}
                  className="text-3xl font-extrabold tracking-tight"
                >
                  {plan.price}
                  <span className="sr-only"> per month excluding GST</span>
                </p>
                <span
                  className={cn(
                    "text-xs font-semibold",
                    isPlatinum ? "text-white/60" : "text-black/50",
                  )}
                >
                  / month · excl. GST
                </span>
                <span
                  className={cn(
                    "text-[10px] uppercase tracking-widest font-bold",
                    isPlatinum ? "text-white/50" : "text-black/40",
                  )}
                >
                  platform fee
                </span>
              </div>

              <Button
                variant="bordered"
                aria-describedby={priceId}
                className={cn(
                  "rounded-full px-8 py-6 font-bold",
                  isPlatinum
                    ? "border-white/30 text-white hover:bg-white/10"
                    : "border-black/30 text-black hover:bg-black/5",
                )}
                endContent={
                  <Icon
                    aria-hidden="true"
                    icon="solar:arrow-right-linear"
                    className="size-4"
                  />
                }
              >
                {plan.cta}
              </Button>
            </div>

            <p
              className={cn(
                "text-xs font-medium",
                isPlatinum ? "text-white/60" : "text-black/60",
              )}
            >
              One-time setup fee:{" "}
              <span className="font-bold">{plan.setupFee}</span>
            </p>
          </section>
        </CardBody>
      </Card>
    </article>
  );
}

function Highlight({
  text,
  isPlatinum,
}: {
  text: string;
  isPlatinum: boolean;
}) {
  return (
    <li className="flex items-center gap-3">
      <Icon
        aria-hidden="true"
        icon="solar:check-circle-bold"
        className={cn(
          "size-5",
          isPlatinum ? "text-indigo-400" : "text-amber-600",
        )}
      />
      <span className="font-semibold">{text}</span>
    </li>
  );
}

function Feature({ text, isPlatinum }: { text: string; isPlatinum: boolean }) {
  return (
    <li className="flex items-start gap-3 text-sm font-medium">
      <Icon
        aria-hidden="true"
        icon="solar:minus-circle-linear"
        className={cn(
          "size-4 mt-0.5",
          isPlatinum ? "text-white/50" : "text-black/40",
        )}
      />
      <span className={isPlatinum ? "text-white/80" : "text-black/70"}>
        {text}
      </span>
    </li>
  );
}
