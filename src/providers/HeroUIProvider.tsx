"use client";

import { ReactNode } from "react";
import { HeroUIProvider as Hero } from "@heroui/react";

function HeroUIProvider({ children }: { children: ReactNode }) {
  return <Hero>{children}</Hero>;
}

export default HeroUIProvider;
