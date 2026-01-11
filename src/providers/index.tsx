"use client";

import HeroUIProvider from "./HeroUIProvider";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return <HeroUIProvider>{children}</HeroUIProvider>;
};
