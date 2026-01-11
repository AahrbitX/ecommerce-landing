"use client";

import AvailabilityMap from "./Calendar";
import {
  Input,
  Textarea,
  Button,
  Card,
  CardBody,
  CardHeader,
  Select,
  SelectItem,
} from "@heroui/react";
import { useGetStarted } from "./context";

export function BookingInterface() {
  const { selectedService } = useGetStarted();

  // Helper to render service-specific fields
  const renderDynamicFields = () => {
    switch (selectedService) {
      case "migration":
        return (
          <Input
            label="Current Platform"
            placeholder="Shopify Plus, Magento, WooCommerce..."
            variant="bordered"
          />
        );
      case "audit":
        return (
          <Input
            label="Store URL for Audit"
            placeholder="https://yourstore.com"
            variant="bordered"
          />
        );
      case "vps":
        return (
          <Select
            label="Projected Traffic"
            variant="bordered"
            placeholder="Select monthly visitors"
          >
            <SelectItem key="low">Under 100k / mo</SelectItem>
            <SelectItem key="med">100k - 500k / mo</SelectItem>
            <SelectItem key="high">500k+ / mo</SelectItem>
          </Select>
        );
      case "logistics":
        return (
          <Input
            label="Current WMS/ERP"
            placeholder="e.g. NetSuite, Increff, Unicommerce..."
            variant="bordered"
          />
        );
      case "apps":
        return (
          <Input
            label="Integration Needs"
            placeholder="e.g. Custom CRM, Loyalty, Mobile App API"
            variant="bordered"
          />
        );
      case "new":
      default:
        return (
          <Input
            label="Industry / Niche"
            placeholder="e.g. Fashion, Electronics, FMCG"
            variant="bordered"
          />
        );
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-6">
      {/* Left: Information & Calendar */}
      <div className="space-y-6">
        <h2 className="text-4xl font-semibold font-raleway text-black tracking-tight">
          Book Your Strategy Session
        </h2>
        <p className="text-default-500 leading-relaxed max-w-lg">
          {selectedService
            ? `Let's discuss your ${selectedService.replace(
                "_",
                " "
              )} requirements. Pick a free slot from our live availability map.`
            : "Pick a time that works for you. We'll use this 30-minute call to audit your current stack and map out your migration path."}
        </p>

        <AvailabilityMap />
      </div>

      {/* Right: Lead Qualification Form */}
      <Card className="bg-white p-4 md:p-8 rounded-[2.5rem] border border-default-100 shadow-sm">
        <CardHeader className="flex flex-col items-start px-4">
          <p className="text-tiny font-bold text-primary uppercase tracking-widest mb-1">
            {selectedService ? selectedService : "General"} Inquiry
          </p>
          <h3 className="text-2xl font-raleway font-semibold text-black">
            Consultation Form
          </h3>
        </CardHeader>
        <CardBody className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Name" placeholder="John Doe" variant="bordered" />
            <Input
              label="Company Email"
              placeholder="john@brand.com"
              variant="bordered"
            />
          </div>

          {/* This part changes based on the ProjectPresets selection */}
          {renderDynamicFields()}

          <Input
            label="Monthly GMV (Optional)"
            placeholder="Select range"
            variant="bordered"
          />

          <Textarea
            label="Tell us about your bottlenecks"
            placeholder={
              selectedService === "audit"
                ? "Which specific pages or flows are performing poorly?"
                : "e.g. Slow checkout, high fees, manual processes..."
            }
            variant="bordered"
            minRows={4}
          />

          <Button
            color="primary"
            className="w-full h-14 font-bold text-lg rounded-2xl shadow-lg shadow-primary/20"
            isDisabled={!selectedService}
          >
            {selectedService
              ? `Request ${
                  selectedService.charAt(0).toUpperCase() +
                  selectedService.slice(1)
                } Call`
              : "Select a Service Above"}
          </Button>

          <p className="text-center text-tiny text-default-400">
            Next step: We will send a Google Meet invite to your email.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
