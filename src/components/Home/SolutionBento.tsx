"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { cn } from "@heroui/react";

const bentoItems = [
  {
    title: "High-Performance Storefront",
    description:
      "Lightning-fast Next.js shop designed for maximum conversion and SEO dominance.",
    icon: "solar:shop-2-linear",
    className: "md:col-span-2 md:row-span-2 bg-blue-50/50",
    iconClass: "text-blue-600",
    hasImage: true, // Placeholder for your main shop screenshot
  },
  {
    title: "Secure Razorpay Integration",
    description:
      "Enterprise-grade payment flows with automated transaction mapping and reconciliation.",
    icon: "solar:card-2-linear",
    className: "md:col-span-2 md:row-span-1 bg-slate-50",
    iconClass: "text-emerald-600",
    hasImage: false,
  },
  {
    title: "Seamless Migration",
    description:
      "Easy migration in from legacy platforms and total data freedom to move out whenever you choose.",
    icon: "solar:transfer-horizontal-linear",
    className: "md:col-span-2 md:row-span-1 bg-orange-50/50",
    iconClass: "text-orange-600",
    hasImage: false,
  },
  {
    title: "CMS-First Marketing",
    description: "Launch campaigns instantly without developer bottlenecks.",
    icon: "solar:document-add-linear",
    className: "md:col-span-1 md:row-span-1 bg-default-50",
    iconClass: "text-purple-600",
  },
  {
    title: "Intelligence & CRM",
    description: "Deep analytics and CRM ready-to-link.",
    icon: "solar:users-group-rounded-linear",
    className: "md:col-span-1 md:row-span-1 bg-default-50",
    iconClass: "text-indigo-600",
  },
  {
    title: "Enterprise Backend",
    description: "Mature framework for mailing, queues, and invoicing.",
    icon: "solar:layers-linear",
    className: "md:col-span-1 md:row-span-1 bg-default-50",
    iconClass: "text-cyan-600",
  },
  {
    title: "Priority Helpdesk",
    description: "24/7 support with direct developer escalation.",
    icon: "solar:shield-check-linear",
    className: "md:col-span-1 md:row-span-1 bg-default-50",
    iconClass: "text-red-600",
  },
];

export default function SolutionBento() {
  return (
    <section className="w-full bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-tiny font-bold tracking-[0.3em] text-primary uppercase mb-3">
            Platform Capabilities
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-black tracking-tighter font-raleway">
            Everything You Need to Scale.
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4">
          {bentoItems.map((item, index) => (
            <div
              key={index}
              className={cn(
                "group relative overflow-hidden rounded-3xl border border-default-100 p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-default-200/50",
                item.className
              )}
            >
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div
                    className={cn(
                      "mb-4 inline-flex p-2 rounded-xl bg-white shadow-sm",
                      item.iconClass
                    )}
                  >
                    <Icon icon={item.icon} width="24" height="24" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 tracking-tight text-black font-raleway">
                    {item.title}
                  </h3>
                  <p className="text-default-500 leading-relaxed text-sm ">
                    {item.description}
                  </p>
                </div>

                {/* IMAGE PLACEHOLDER: This is where you can drop your <img> or <Image /> components */}
                {item.hasImage && (
                  <div className="hidden sm:block absolute bottom-0 right-0 w-1/2 h-1/2 translate-y-4 translate-x-4 overflow-hidden rounded-tl-2xl border-l border-t border-default-200 bg-white/50 p-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="w-full h-full bg-default-100 rounded-lg flex items-center justify-center italic text-tiny text-default-400">
                      {/* <img src="/your-screenshot.png" className="object-cover" /> */}
                      UI Mockup
                    </div>
                  </div>
                )}
              </div>

              {/* Decorative Background Element */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/20 blur-2xl transition-all group-hover:bg-white/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
