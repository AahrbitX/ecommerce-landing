"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { Button, Input, Divider } from "@heroui/react";
import Image from "next/image";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: "AahrbitX°", href: "https://aahrbitx.in" },
      {
        name: "Next.js Storefront",
        href: "https://ecommerce-demo.aahrbitx.in",
      },
      { name: "Saleor", href: "https://saleor.io" },
      { name: "Razorpay", href: "https://razorpay.com" },
    ],
    Company: [
      { name: "About Us", href: "https://aahrbitx.in/about" },
      { name: "Privacy Policy", href: "/docs/privacy-policy" },
      { name: "Terms of Service", href: "/docs/terms-of-services" },
    ],
    Support: [
      { name: "Documentation", href: "/docs" },
      { name: "Priority Helpdesk", href: "/features#helpdesk" },
    ],
  };

  return (
    <footer className="w-full bg-white pt-10 pb-0 border-t border-default-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-8">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                <Image
                  src={"/aahrbitx-icon.png"}
                  height={30}
                  width={30}
                  alt="logo"
                />
              </div>
              <span className="text-2xl font-semibold font-raleway">
                AahrbitX°
              </span>
            </div>
            <p className="text-default-500 max-w-sm leading-relaxed">
              Engineering high-performance headless commerce for the next
              generation of global brands. No revenue cuts, just pure ownership.
            </p>
            <div className="flex gap-4">
              <Button
                as={Link}
                isIconOnly
                variant="flat"
                radius="full"
                size="sm"
                href="https://aahrbitx.in"
              >
                <Icon icon="solar:share-circle-linear" width={20} />
              </Button>
              <Button isIconOnly variant="flat" radius="full" size="sm">
                <Icon icon="lucide:linkedin" width={18} />
              </Button>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="flex flex-col gap-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-black">
                  {title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        target={
                          link.href.startsWith("http") ? "_blank" : "_self"
                        }
                        className="text-default-500 hover:text-primary transition-colors text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter / CTA Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-black">
              Stay Updated
            </h4>
            <p className="text-xs text-default-400">
              Get the latest on our Ecommerce Updates.
            </p>
            <div className="flex flex-col gap-2">
              <Input
                variant="flat"
                placeholder="email@company.com"
                size="sm"
                classNames={{ inputWrapper: "bg-default-50" }}
              />
              <Button color="primary" size="sm" className="font-bold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <Divider className="opacity-50" />

        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-default-400 mb-8">
          <p>© {currentYear} AahrbitX°. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-1">
              <Icon icon="solar:shield-check-bold" className="text-green-500" />
              ISO 27001 Compliant
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="solar:globus-bold" className="text-blue-500" />
              Global Edge Delivery
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
