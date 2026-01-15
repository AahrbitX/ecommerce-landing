"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { cn } from "@heroui/react";

const GridPattern = ({ className, ...props }: any) => (
  <svg className={className} {...props}>
    <defs>
      <pattern
        id="grid"
        width="40"
        height="40"
        patternUnits="userSpaceOnUse"
        x="-1"
        y="-1"
      >
        <path d="M.5 40V.5H40" fill="none" strokeDasharray="4 2" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

type FeatureType = {
  title: string;
  description: string;
  icon: string;
};

export function InfrastructureFeatureSection() {
  return (
    <section
      aria-labelledby="platform-features-heading"
      className="mx-auto w-full max-w-6xl space-y-12 py-20 px-6"
    >
      <div role="list" className="overflow-hidden rounded-3xl">
        <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              className="hover:bg-accent/5 transition-colors duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  className,
  ...props
}: React.ComponentProps<"article"> & {
  feature: FeatureType;
}) {
  return (
    <article
      aria-labelledby={`${feature.title}-heading`}
      className={cn(
        "group relative overflow-hidden bg-background p-4 focus-within:ring-2 focus-within:ring-ring",
        className
      )}
      {...props}
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-[0.03] transition-opacity group-hover:opacity-[0.07]">
        <GridPattern
          className="absolute inset-0 size-full stroke-foreground"
          height={40}
          width={40}
        />
      </div>

      <div className="flex flex-col h-full">
        <div className="mb-6 inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon icon={feature.icon} className="size-6" />
        </div>

        <h3
          id={`${feature.title}-heading`}
          className="text-base font-bold tracking-tight text-foreground"
        >
          {feature.title}
        </h3>

        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          {feature.description}
        </p>
      </div>
    </article>
  );
}

const features: FeatureType[] = [
  {
    title: "Dedicated VPS Isolation",
    icon: "solar:server-square-bold-duotone",
    description:
      "Every client runs on an isolated VPS with dedicated CPU and memory to eliminate collisions and enforce strong security boundaries.",
  },
  {
    title: "Next.js Storefront",
    icon: "solar:layers-minimalistic-bold-duotone",
    description:
      "Highly optimized storefront with edge caching and ISR, enabling lightning-fast updates without compromising Saleor performance.",
  },
  {
    title: "Isolated Microservices",
    icon: "solar:cpu-bold-duotone",
    description:
      "Orders, payments, and search indexing run as dedicated processes per tenant, ensuring stability during extreme traffic spikes.",
  },
  {
    title: "Native Site Analytics",
    icon: "solar:chart-2-bold-duotone",
    description:
      "Deeper analytics that pull directly from Saleor database records for true conversion insights, bypassing ad-blocker limitations.",
  },
  {
    title: "Beyond SaaS Limits",
    icon: "solar:magic-stick-3-bold-duotone",
    description:
      "No shared database constraints or forced plugins. Full control over data, logic, and scaling paths as your enterprise grows.",
  },
  {
    title: "Architectural Security",
    icon: "solar:shield-check-bold-duotone",
    description:
      "Network-level isolation and infrastructure-first security decisions designed to meet stringent enterprise compliance needs.",
  },
];
