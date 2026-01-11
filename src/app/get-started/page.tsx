"use client";

import { ProjectPresets } from "@/components/GetStarted/ProjectPresets";
import { BookingInterface } from "@/components/GetStarted/BookInterface";
import { Suspense } from "react";
import { GetStartedProvider } from "@/components/GetStarted/context";
import { TextAnimate } from "@/components/ui/TextAnimate";

export default function GetStartedPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GetStartedProvider>
        <main className="container mx-auto pt-32">
          <h1 className="font-raleway text-4xl sm:text-5xl md:text-6xl text-center font-semibold mb-4">
            <TextAnimate animation="slideUp" once>
              Lets Get into Business
            </TextAnimate>
          </h1>
          <ProjectPresets />
          <BookingInterface />
        </main>
      </GetStartedProvider>
    </Suspense>
  );
}
