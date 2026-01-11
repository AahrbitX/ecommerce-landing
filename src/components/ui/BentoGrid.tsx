"use client";

import { Button, cn } from "@heroui/react";
import Link from "next/link";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import { Icon } from "@iconify/react";

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string;
  className: string;
  background: ReactNode;
  iconName: string;
  description: string;
  href: string;
  cta: string;
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-1 md:grid-cols-3 gap-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const BentoCard = ({
  name,
  className,
  background,
  iconName,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-4xl",
      "bg-white border border-default-100",
      "transition-all duration-500 hover:border-primary/30",
      className
    )}
    {...props}
  >
    <div className="absolute inset-0 z-0 pointer-events-none">{background}</div>
    <div className="z-10 flex flex-col justify-end h-full p-8 transition-all duration-500 lg:group-hover:-translate-y-8">
      <div className="flex flex-col gap-2">
        <div className="mb-2 inline-flex w-fit p-3 rounded-2xl bg-white border border-default-50 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
          <Icon icon={iconName} className="h-8 w-8 text-black" />
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-black font-raleway">
          {name}
        </h3>
        <p className="max-w-70 text-default-500 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>

    {/* CTA Layer (Slide-in) */}
    <div className="absolute bottom-0 z-20 flex w-full translate-y-9 transform-gpu flex-row items-center p-8 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 pointer-events-auto">
      <Button
        as={Link}
        href={href}
        variant="light"
        size="sm"
        color="primary"
        className="px-2 font-bold group/btn"
        endContent={
          <Icon
            icon="solar:arrow-right-linear"
            className="transition-transform group-hover/btn:translate-x-1"
          />
        }
      >
        {cta}
      </Button>
    </div>
  </div>
);

export { BentoCard, BentoGrid };
