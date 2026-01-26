"use client";

import { cn } from "@heroui/react";
import { useRouter } from "next/navigation";
import { HoverButton } from "@/components/ui/HoverButton";

type HeroCtaProps = {
  title: string;
  description: string;
  ctaLabel?: string;
  className?: string;
};

export const CTA = ({
  title,
  description,
  ctaLabel = "Migrate to AahrbitX",
  className,
}: HeroCtaProps) => {
  const router = useRouter();

  return (
    <div
      className={cn(
        "mt-12 p-6 rounded-3xl bg-default-100 flex flex-col md:flex-row items-center justify-between gap-6 my-4",
        className,
      )}
    >
      <div>
        <h4 className="text-xl font-semibold font-raleway text-black mb-2">
          {title}
        </h4>
        <p className="text-default-500 text-sm">{description}</p>
      </div>
      <HoverButton onClick={() => router.push("/get-started")}>
        {ctaLabel}
      </HoverButton>
    </div>
  );
};
