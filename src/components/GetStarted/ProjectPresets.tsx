"use client";

import { cn } from "@heroui/react";
import { Icon } from "@iconify/react";
import { Card, CardBody } from "@heroui/react";
import { useGetStarted, ServiceType } from "./context";

const requirements: { label: string; value: ServiceType; icon: string }[] = [
  { label: "New Store Build", value: "new", icon: "solar:shop-2-linear" },
  {
    label: "Migration (Shopify/Woo)",
    value: "migration",
    icon: "solar:transfer-horizontal-linear",
  },
  {
    label: "Custom Store Dev",
    value: "apps",
    icon: "icon-park-outline:application",
  },
  { label: "Dedicated VPS", value: "vps", icon: "solar:server-square-linear" },
  {
    label: "SEO & Search Indexing",
    value: "seo",
    icon: "solar:delivery-linear",
  },
  {
    label: "Ecommerce Consultation",
    value: "consult",
    icon: "carbon:ibm-consulting-advantage-assistant",
  },
];

export function ProjectPresets() {
  const { selectedService, setSelectedService } = useGetStarted();

  return (
    <div className="w-full max-w-5xl mx-auto mb-12 px-4">
      <h2 className="text-2xl font-semibold mb-8 font-raleway text-black tracking-tight text-center">
        What are we building?
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {requirements.map((item) => (
          <Card
            key={item.value}
            isPressable
            disableRipple
            onPress={() => setSelectedService(item.value)}
            className={cn(
              "border-2 transition-all duration-300",
              selectedService === item.value
                ? "border-primary bg-primary/5 ring-4 ring-primary/10"
                : "border-default-100 bg-white",
            )}
          >
            <CardBody className="flex flex-col items-center justify-center p-6 gap-3 text-center">
              <Icon
                icon={item.icon}
                width="28"
                className={cn(
                  selectedService === item.value
                    ? "text-primary"
                    : "text-default-400",
                )}
              />
              <span
                className={cn(
                  "text-xs font-bold leading-tight",
                  selectedService === item.value
                    ? "text-primary"
                    : "text-default-600",
                )}
              >
                {item.label}
              </span>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
