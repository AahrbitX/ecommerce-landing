"use client";

import ReactLenis from "lenis/react";
import HeroUIProvider from "./HeroUIProvider";
import { ProgressBar } from "@/components/ui/ProgressBar";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <HeroUIProvider>
      <ProgressBar />
      {children}
      <ReactLenis root />
    </HeroUIProvider>
  );
};
