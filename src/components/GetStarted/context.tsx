"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";

// Define the Service Types
export type ServiceType =
  | "new"
  | "migration"
  | "apps"
  | "audit"
  | "vps"
  | "logistics"
  | null;

interface GetStartedContextProps {
  selectedService: ServiceType;
  setSelectedService: (service: ServiceType) => void;
}

const GetStartedContext = createContext<GetStartedContextProps | undefined>(
  undefined
);

export function GetStartedProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const [selectedService, setSelectedService] = useState<ServiceType>(null);

  // Sync with Search Params on mount
  useEffect(() => {
    const service = searchParams.get("service") as ServiceType;
    if (service) setSelectedService(service);
  }, [searchParams]);

  return (
    <GetStartedContext.Provider value={{ selectedService, setSelectedService }}>
      {children}
    </GetStartedContext.Provider>
  );
}

export const useGetStarted = () => {
  const context = useContext(GetStartedContext);
  if (!context)
    throw new Error("useGetStarted must be used within GetStartedProvider");
  return context;
};
