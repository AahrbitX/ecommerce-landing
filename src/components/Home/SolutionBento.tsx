"use client";

import { cn } from "@heroui/react";
import { Icon } from "@iconify/react";

function BusinessSolutionGrid() {
  const features = [
    {
      icon: "solar:shop-2-linear",
      title: "High-Performance Storefront",
      description:
        "Lightning-fast Next.js shop designed for conversion and SEO dominance.",
    },
    {
      icon: "solar:card-2-linear",
      title: "Razorpay Secure Payments",
      description:
        "Enterprise payment flows with automated reconciliation and mapping.",
    },
    {
      icon: "solar:transfer-horizontal-linear",
      title: "Easy Migration",
      description:
        "Seamless data migration in from legacy systems and total freedom to export out.",
    },
    {
      icon: "solar:document-add-linear",
      title: "CMS-First Marketing",
      description:
        "Launch campaigns instantly without developer bottlenecks via Next.js.",
    },
    {
      icon: "solar:layers-linear",
      title: "Enterprise Backend",
      description:
        "Mature architecture handling mailing, job queueing, and automated invoicing.",
    },
    {
      icon: "solar:shield-check-linear",
      title: "Priority Helpdesk",
      description:
        "Dedicated 24/7 support with direct developer escalation channels.",
    },
    {
      icon: "vaadin:chart-3d",
      title: "Useful Insights",
      description:
        "Required analytics for ecommerce operations and customer behaviour.",
    },
    {
      icon: "ic:outline-discount",
      title: "Manage Offers Efficiently",
      description:
        "Giftcards, discounts and voucher distribution are managed at ease",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto p-10 px-4">
      <div className="text-center sm:text-start">
        <p className="text-tiny font-bold tracking-[0.3em] text-primary uppercase mb-3">
          Core Capabilities
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold text-black tracking-tighter font-raleway">
          Total Commerce Control that needed.
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  relative z-10 py-10 max-w-7xl mx-auto px-6">
        {features.map((feature, index) => (
          <Feature key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </section>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: string;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r  py-10 relative group/feature border-neutral-400",
        (index === 0 || index === 4) && "lg:border-l border-neutral-400",
        index < 4 && "lg:border-b border-neutral-400",
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400">
        <Icon icon={icon} fontSize={32} />
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};

export default BusinessSolutionGrid;
