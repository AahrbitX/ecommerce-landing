"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { Button } from "@heroui/react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      {/* Branding */}
      <div className="mb-12 opacity-80">
        <Link href={"https://aahrbitx.in"} target="_blank">
          <Image src="/aahrbitx-logo.png" alt="logo" width={300} height={150} />
        </Link>
      </div>

      {/* Error Message */}
      <div className="space-y-4">
        <h1 className="text-8xl font-black tracking-tighter text-muted-foreground/20">
          404
        </h1>
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Page not found
        </h2>
        <p className="mx-auto max-w-md text-muted-foreground">
          The page you are looking for doesn&apos;t exist or has been moved to a
          new URL. Let&apos;s get you back on track.
        </p>
      </div>

      {/* Actions */}
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Button as={Link} href="/" variant="flat">
          <Icon icon="lucide:home" className="h-4 w-4" />
          Back to Home
        </Button>

        <Button
          onPress={() => typeof window !== "undefined" && window.history.back()}
          variant="light"
        >
          <Icon icon="lucide:arrow-left" className="h-4 w-4" />
          Go Back
        </Button>
      </div>
    </div>
  );
}
