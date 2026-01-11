"use client";

import { cn } from "@heroui/react";
import { Icon } from "@iconify/react";
import React, { forwardRef, useRef } from "react";
import { AnimatedBeam } from "../ui/AnimatedBeam";

const Circle = forwardRef<
  HTMLDivElement,
  {
    className?: string;
    children?: React.ReactNode;
    glow?: boolean;
    label?: string;
    colorClass?: string;
  }
>(
  (
    { className, children, glow, label, colorClass = "border-primary/20" },
    ref
  ) => {
    return (
      <div className="flex flex-col items-center gap-1">
        <div
          ref={ref}
          className={cn(
            "z-30 flex size-14 md:size-16 items-center justify-center rounded-full border-2 bg-white p-2 shadow-sm transition-all duration-500",
            colorClass,
            glow &&
              "shadow-[0_0_20px_-5px_rgba(var(--heroui-primary-rgb),0.3)] ring-4 ring-primary/5",
            className
          )}
        >
          {children}
        </div>
        {label && (
          <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-tighter text-default-500 whitespace-nowrap">
            {label}
          </span>
        )}
      </div>
    );
  }
);

Circle.displayName = "Circle";

export function FeatureArchitecture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  const vRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const cRefs = [useRef(null), useRef(null), useRef(null)];
  const rRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const bRefs = [useRef(null), useRef(null), useRef(null)];

  return (
    <div
      className="relative flex h-140 md:h-200 w-full items-center justify-center overflow-hidden rounded-[3rem] bg-white  max-w-6xl mx-auto py-5 my-4"
      ref={containerRef}
    >
      {/* 1. CENTER HUB */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
        <div className="relative flex flex-col items-center gap-2">
          <div className="absolute inset-2 animate-ping rounded-full bg-primary/20 duration-3000" />
          <Circle
            ref={centerRef}
            className="size-16 md:size-32 border-primary border-4 bg-white"
            glow
          >
            <Icon
              icon="solar:shop-2-bold"
              className="size-8 md:size-16 text-primary"
            />
          </Circle>
          <div className="flex flex-col items-center bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl border border-primary/10 shadow-sm">
            <span className="text-[9px] md:text-[12px] font-black uppercase tracking-widest text-black">
              Shop App
            </span>
            <span className="text-[6px] md:text-[8px] font-bold uppercase tracking-widest text-primary whitespace-nowrap">
              AahrbitX Engine
            </span>
          </div>
        </div>
      </div>

      {/* 2. TOP ZONE: Infrastructure (Brought closer on Mobile) */}
      <div className="absolute top-4 md:top-10 left-1/2 -translate-x-1/2 z-40">
        <div className="flex gap-4 md:gap-6 p-4 md:p-4 border-2 border-dashed border-cyan-200 rounded-2xl md:rounded-4xl bg-cyan-50/30 relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 text-[7px] md:text-[10px] font-black text-cyan-600 uppercase tracking-widest border border-cyan-100 rounded-full">
            Infrastructure
          </span>
          <Circle ref={vRefs[0]} label="VPS" colorClass="border-cyan-200">
            <Icon
              icon="solar:server-square-bold"
              className="text-cyan-500 size-5 md:size-7"
            />
          </Circle>
          <Circle ref={vRefs[1]} label="Security" colorClass="border-cyan-200">
            <Icon
              icon="solar:shield-keyhole-bold"
              className="text-cyan-500 size-5 md:size-7"
            />
          </Circle>
          <Circle ref={vRefs[2]} label="Payments" colorClass="border-cyan-200">
            <Icon
              icon="solar:card-2-bold"
              className="text-cyan-500 size-5 md:size-7"
            />
          </Circle>
          <Circle ref={vRefs[3]} label="Search" colorClass="border-cyan-200">
            <Icon
              icon="solar:magnifer-bold"
              className="text-cyan-500 size-5 md:size-7"
            />
          </Circle>
        </div>
      </div>

      {/* 3. LEFT ZONE: Customers (Closed in on Mobile) */}
      <div className="absolute left-3 md:left-12 top-1/2 -translate-y-1/2 z-40">
        <div className="flex flex-col gap-2 md:gap-6 p-2 md:p-4 border-2 border-dashed border-purple-200 rounded-2xl md:rounded-4xl bg-purple-50/30 relative">
          <span className="absolute top-1/2 -left-9 md:-left-12 -translate-y-1/2 -rotate-90 bg-white px-2 text-[7px] md:text-[10px] font-black text-purple-600 uppercase tracking-widest border border-purple-100 rounded-full">
            Customers
          </span>
          <Circle ref={cRefs[0]} colorClass="border-purple-200">
            <Icon
              icon="solar:user-bold"
              className="text-purple-500 size-5 md:size-7"
            />
          </Circle>
          <Circle ref={cRefs[1]} colorClass="border-purple-200">
            <Icon
              icon="solar:cart-large-bold"
              className="text-purple-500 size-5 md:size-7"
            />
          </Circle>
          <Circle ref={cRefs[2]} colorClass="border-purple-200">
            <Icon
              icon="solar:users-group-two-rounded-bold"
              className="text-purple-500 size-5 md:size-7"
            />
          </Circle>
        </div>
      </div>

      {/* 4. RIGHT ZONE: Admin (Closed in on Mobile) */}
      <div className="absolute right-3 md:right-12 top-1/2 -translate-y-1/2 z-40">
        <div className="flex flex-col gap-1.5 md:gap-6 p-2 md:p-4 border-2 border-dashed border-amber-200 rounded-2xl md:rounded-4xl bg-amber-50/30 relative">
          <span className="absolute top-1/2 -right-10 md:-right-14 translate-y-1/2 rotate-90 bg-white px-2 text-[7px] md:text-[10px] font-black text-amber-600 uppercase tracking-widest border border-amber-100 rounded-full whitespace-nowrap">
            Admin & CMS
          </span>
          <Circle ref={rRefs[0]} label="Billing" colorClass="border-amber-200">
            <Icon
              icon="solar:document-text-bold"
              className="text-amber-500 size-5 md:size-7"
            />
          </Circle>
          <Circle
            ref={rRefs[1]}
            label="Analytics"
            colorClass="border-amber-200"
          >
            <Icon
              icon="solar:chart-square-bold"
              className="text-amber-500 size-5 md:size-7"
            />
          </Circle>
          <Circle ref={rRefs[2]} label="CMS" colorClass="border-amber-200">
            <Icon
              icon="solar:window-frame-bold"
              className="text-amber-500 size-5 md:size-7"
            />
          </Circle>
          <Circle ref={rRefs[3]} label="Config" colorClass="border-amber-200">
            <Icon
              icon="solar:settings-bold"
              className="text-amber-500 size-5 md:size-7"
            />
          </Circle>
        </div>
      </div>

      {/* 5. BOTTOM ZONE: Stability (Brought closer on Mobile) */}
      <div className="absolute bottom-2 md:bottom-10 left-1/2 -translate-x-1/2 z-40">
        <div className="flex gap-5 md:gap-6 p-5 md:p-4 border-2 border-dashed border-emerald-200 rounded-2xl md:rounded-4xl bg-emerald-50/30 relative">
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-2 text-[7px] md:text-[10px] font-black text-emerald-600 uppercase tracking-widest border border-emerald-100 rounded-full">
            Stability
          </span>
          <Circle ref={bRefs[0]} label="Uptime" colorClass="border-emerald-200">
            <Icon
              icon="solar:pulse-bold"
              className="text-emerald-500 size-5 md:size-7"
            />
          </Circle>
          <Circle
            ref={bRefs[1]}
            label="Support"
            colorClass="border-emerald-200"
          >
            <Icon
              icon="solar:chat-round-dots-bold"
              className="text-emerald-500 size-5 md:size-7"
            />
          </Circle>
          <Circle
            ref={bRefs[2]}
            label="Dev Team"
            colorClass="border-emerald-200"
          >
            <Icon
              icon="solar:code-bold"
              className="text-emerald-500 size-5 md:size-7"
            />
          </Circle>
        </div>
      </div>

      {/* BEAMS */}
      {vRefs.map((ref, i) => (
        <AnimatedBeam
          key={`v-${i}`}
          containerRef={containerRef}
          fromRef={ref}
          toRef={centerRef}
          curvature={i === 0 ? -10 : i === 3 ? 10 : i === 1 ? -15 : 15}
        />
      ))}
      {cRefs.map((ref, i) => (
        <AnimatedBeam
          key={`c-${i}`}
          containerRef={containerRef}
          fromRef={ref}
          toRef={centerRef}
          curvature={i === 0 ? 30 : i === 2 ? -30 : 0}
        />
      ))}
      {rRefs.map((ref, i) => (
        <AnimatedBeam
          key={`r-${i}`}
          containerRef={containerRef}
          fromRef={ref}
          toRef={centerRef}
          curvature={i === 0 ? -35 : i === 3 ? 35 : i === 1 ? -15 : 15}
        />
      ))}
      {bRefs.map((ref, i) => (
        <AnimatedBeam
          key={`b-${i}`}
          containerRef={containerRef}
          fromRef={ref}
          toRef={centerRef}
          curvature={i === 0 ? 20 : i === 2 ? -10 : 0}
          reverse
        />
      ))}
    </div>
  );
}
