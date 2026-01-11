"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { BentoCard, BentoGrid } from "../ui/BentoGrid";

const features = [
  {
    iconName: "solar:shop-2-linear",
    name: "High-Performance Storefront",
    description:
      "Lightning-fast Next.js shop designed for conversion and SEO dominance.",
    href: "#",
    cta: "Explore Storefront",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute right-0 top-10 h-full w-full opacity-40 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
        <Image
          src="/storefront.png"
          alt="Storefront"
          width={400}
          height={300}
          className="ml-auto rounded-tl-2xl border-l border-t border-default-200 object-cover"
        />
      </div>
    ),
  },
  {
    iconName: "solar:card-2-linear",
    name: "Razorpay Secure Payments",
    description:
      "Enterprise payment flows with automated reconciliation and mapping.",
    href: "#",
    cta: "Security details",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute -right-2.5 top-4 opacity-10 group-hover:opacity-20 group-hover:rotate-6 transition-all">
        <Icon icon="solar:card-transfer-bold" width={200} />
      </div>
    ),
  },
  {
    iconName: "solar:transfer-horizontal-linear",
    name: "Easy Migration",
    description:
      "Seamless data migration in from legacy systems and total freedom to export out.",
    href: "#",
    cta: "Migration guide",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute -bottom-5 -right-5 opacity-10 group-hover:scale-110 transition-transform">
        <Icon icon="solar:globus-linear" width={180} />
      </div>
    ),
  },
  {
    iconName: "solar:document-add-linear",
    name: "CMS-First Marketing",
    description:
      "Launch campaigns instantly without developer bottlenecks via Next.js.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute right-4 top-4 h-50 w-75 rounded-xl border bg-white shadow-sm opacity-5 group-hover:opacity-100 transition-opacity overflow-hidden">
        {/* Placeholder for CMS Dashboard snippet */}
        <div className="h-4 w-full bg-default-100 mb-2" />
        <div className="p-4 space-y-2">
          <div className="h-2 w-1/2 bg-default-100 rounded" />
          <div className="h-2 w-full bg-default-50 rounded" />
        </div>
      </div>
    ),
  },
  {
    iconName: "solar:layers-linear",
    name: "Enterprise Backend",
    description:
      "Mature architecture handling mailing, job queueing, and automated invoicing.",
    href: "#",
    cta: "Infrastructure",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-5">
        <Icon icon="solar:database-bold" width={220} />
      </div>
    ),
  },
  {
    iconName: "solar:shield-check-linear",
    name: "Priority Helpdesk",
    description:
      "Dedicated 24/7 support with direct developer escalation channels.",
    href: "#",
    cta: "Support tiers",
    className: "col-span-3 lg:col-span-1",
    background: null,
  },
];

export default function BusinessSolutionGrid() {
  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-tiny font-bold tracking-[0.3em] text-primary uppercase mb-3">
            Core Capabilities
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-black tracking-tighter font-raleway">
            Total Commerce Control.
          </h2>
        </div>

        <BentoGrid>
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
