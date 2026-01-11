"use client";

import { cn } from "@heroui/react";
import { Icon } from "@iconify/react";

const advantages = [
  {
    title: "No Vendor Lock-in",
    description:
      "Gain complete control over your codebase and data. Our open-source foundation means you're never tied to a single platform's limitations or roadmap.",
    icon: "solar:lock-unlocked-linear",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "No Revenue-based Fees",
    description:
      "Stop paying a percentage of your success. Our transparent, fixed-cost infrastructure model eliminates variable fees as you scale your volume.",
    icon: "solar:wad-of-money-linear",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    title: "Full Infrastructure Ownership",
    description:
      "Deploy on your dedicated servers or cloud. Manage your environment at every layer, ensuring maximum performance, security, and data sovereignty.",
    icon: "solar:server-square-cloud-linear",
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
];

export default function AdvantageSection() {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8  sm:border-default-100 sm:border-1 mx-auto max-w-7xl rounded-2xl sm:shadow-lg">
      <div className="max-w-7xl mx-auto">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-18">
          <div className="max-w-2xl">
            <p className="text-tiny font-bold tracking-[0.3em] text-primary uppercase mb-4">
              The AahrbitX° Advantage
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold text-black tracking-tighter leading-tight font-raleway">
              Own Your Future.
              <br />
              Own Your Commerce.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-default-500 text-md leading-relaxed">
              Break free from proprietary platforms. Our headless, open-source
              architecture gives you total control over code, data, and
              infrastructure—unlocking true scalability and cost-efficiency.
            </p>
          </div>
        </div>

        {/* Advantage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col transition-all duration-300"
            >
              {/* Icon Container */}
              <div
                className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3",
                  item.bg,
                  item.color
                )}
              >
                <Icon icon={item.icon} width="32" height="32" />
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-semibold font-raleway text-black mb-3">
                {item.title}
              </h3>
              <p className="text-default-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
