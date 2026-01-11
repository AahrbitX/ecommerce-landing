"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { cn } from "@heroui/react";
import { HoverButton } from "../ui/HoverButton";
import { useRouter } from "next/navigation";
import { CTA } from "../ui/CTA";

const features = [
  {
    name: "Revenue-Based Fees",
    aahrbit: "0% (Fixed Infra)",
    shopify: "2% - 0.5% + App Fees",
    woo: "0% (But High Server Cost)",
  },
  {
    name: "Page Load Speed",
    aahrbit: "Sub-300ms (Next.js Edge)",
    shopify: "Varies (Theme Dependent)",
    woo: "Slow (DB Intensive)",
  },
  {
    name: "Customization Depth",
    aahrbit: "Infinite (Headless)",
    shopify: "Limited by Liquid/Apps",
    woo: "High (But Breaks Easily)",
  },
  {
    name: "Data & Code Ownership",
    aahrbit: "100% (Your VPS)",
    shopify: "Leased (Vendor Lock-in)",
    woo: "100% (Manual Hosting)",
  },
  {
    name: "Maintenance Support",
    aahrbit: "Priority Helpdesk Included",
    shopify: "Generic Support",
    woo: "DIY or Expensive Agency",
  },
];

const CTAObj = {
  title: 'Tired of "Success Taxes" and Slow Load Times?',
  description: "Stop paying for limitations. Switch to a modern architecture.",
};

export default function ComparisonSection() {
  const router = useRouter();
  return (
    <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-tiny font-bold tracking-[0.3em] text-primary uppercase mb-3">
            The Market Standard vs. AahrbitX°
          </p>
          <h2 className="text-4xl md:text-5xl font-raleway font-semibold text-black tracking-tighter">
            Choose a Stack built for Growth.
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-default-100">
                <th className="py-6 px-4 text-sm font-bold text-default-400 uppercase tracking-widest">
                  Capabilities
                </th>
                <th className="py-6 px-4">
                  <div className="flex items-center gap-2 text-primary">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon
                        icon="solar:star-fall-minimalistic-bold"
                        width="20"
                      />
                    </div>
                    <span className="font-black text-xl">AahrbitX°</span>
                  </div>
                </th>
                <th className="py-6 px-4 text-default-400 font-bold italic">
                  Shopify Plus
                </th>
                <th className="py-6 px-4 text-default-400 font-bold italic">
                  WooCommerce
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-default-100">
              {features.map((feature, index) => (
                <tr
                  key={index}
                  className="group hover:bg-default-50/50 transition-colors"
                >
                  <td className="py-6 px-4 font-bold text-black border-r border-default-50">
                    {feature.name}
                  </td>
                  <td className="py-6 px-4 font-bold text-primary">
                    <div className="flex items-center gap-2">
                      <Icon
                        icon="solar:check-circle-bold"
                        className="text-primary"
                        width="20"
                      />
                      {feature.aahrbit}
                    </div>
                  </td>
                  <td className="py-6 px-4 text-default-500">
                    <div className="flex items-center gap-2">
                      <Icon
                        icon="solar:close-circle-linear"
                        className="text-default-300"
                        width="20"
                      />
                      {feature.shopify}
                    </div>
                  </td>
                  <td className="py-6 px-4 text-default-500">
                    <div className="flex items-center gap-2">
                      <Icon
                        icon="solar:info-circle-linear"
                        className="text-default-300"
                        width="20"
                      />
                      {feature.woo}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <CTA {...CTAObj} />
      </div>
    </section>
  );
}
