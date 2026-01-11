"use client";

import { ProgressBar } from "@/components/ui/ProgressBar";
import HeroUIProvider from "./HeroUIProvider";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <HeroUIProvider>
      <ProgressBar />
      {children}
    </HeroUIProvider>
  );
};
