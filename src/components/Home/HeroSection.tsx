"use client";

import Link from "next/link";
import { TextAnimate } from "../ui/TextAnimate";
import CurvedLoop from "../ui/CurvedLoop";
import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";

function HeroSection() {
  return (
    <>
      <section
        id="hero-section"
        className="pt-4 pb-10 md:py-8 lg:py-6 container mx-auto px-4"
      >
        <h1 className="relative  mx-auto text-center text-4xl line font-semibold md:text-5xl lg:text-7xl text-balance font-raleway">
          <TextAnimate animation="slideUp" by="word" once>
            A Proper Scaling Solution for Modern Commerce
          </TextAnimate>
        </h1>
        <p className="text-neutral-500 py-4 text-sm sm:text-md md:text-lg text-center max-w-4xl mx-auto leading-6 sm:leading-8">
          Built for businesses that have outgrown{" "}
          <Link href={"/features#saas-limits"}>SaaS limits</Link> — delivering{" "}
          <Link href={"/features#performance"}>enterprise performance</Link>,{" "}
          <Link href={"/features#ownership"}>full ownership</Link>, and{" "}
          <Link href={"/pricing"}>predictable costs</Link> without revenue-based
          lock-ins
        </p>
        <div className="mx-auto max-w-md flex items-center justify-center gap-4 mt-2">
          <Button
            variant="bordered"
            color="default"
            startContent={
              <Icon icon="solar:round-alt-arrow-right-linear" width={20} />
            }
          >
            View Demo
          </Button>
          <Button
            startContent={<Icon icon="solar:chat-line-linear" width={20} />}
          >
            Talk with us
          </Button>
        </div>
      </section>
      <CurvedLoop
        marqueeText="No ✦ Vendor ✦ Lock-in ✦ Absolute ✦ Freedom ✦"
        speed={1}
        curveAmount={180}
        interactive={false}
      />
    </>
  );
}

export default HeroSection;
