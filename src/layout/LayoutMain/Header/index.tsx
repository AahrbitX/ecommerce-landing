"use client";

import { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import {
  NoticeBar,
  noticebarHeight,
  type NoticeBarProps,
} from "@/components/NoticeBar";
import { useScrollTrigger } from "@/hooks/useScrollTrigger";
import Link from "next/link";
import { TextAnimate } from "@/components/ui/TextAnimate";

type HeaderProps = {
  noticebar: null | NoticeBarProps["item"];
};

export function Header({ noticebar }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Trigger is true when we scroll past the notice bar height
  const trigger = useScrollTrigger({
    threshold: noticebarHeight,
  });

  const menuItems = [
    { name: "Features", href: "/features", isPrimary: true },
    { name: "Tech Stack", href: "/features#tech-stack", isPrimary: true },
    { name: "FAQs", href: "/#faq", isPrimary: true },
    { name: "Pricing", href: "/pricing", isPrimary: true },
    { name: "Contact", href: "/get-started", isPrimary: false },
  ];

  return (
    <div
      className="fixed top-0 right-0 left-0 w-full transition-transform duration-300 ease-in-out z-[1000] will-change-transform"
      style={{
        // The wrapper moves the NoticeBar and Navbar as one unit
        transform: trigger
          ? `translateY(-${noticebarHeight}px)`
          : "translateY(0)",
      }}
    >
      {/* 1. Notice Bar */}
      {noticebar && <NoticeBar item={noticebar} />}

      {/* 2. Controlled Navbar */}
      <Navbar
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
        className="bg-background/70 backdrop-blur-md"
        classNames={{
          wrapper: "max-w-8xl justify-between px-4 sm:px-6",
        }}
        height="60px"
        isBordered
      >
        <NavbarContent>
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="sm:hidden"
            icon={(isOpen) => (
              <Icon
                icon={isOpen ? "line-md:close" : "solar:hamburger-menu-linear"}
                width="24"
                height="24"
              />
            )}
          />
          <NavbarBrand>
            <Link href="/" className="flex items-center gap-2">
              <span className="font-bold text-inherit text-md tracking-tight">
                AahrbitX&deg; Ecommerce
              </span>
            </Link>
          </NavbarBrand>
        </NavbarContent>

        {/* Desktop Navigation */}
        <NavbarContent className="hidden sm:flex gap-8" justify="center">
          {menuItems
            .filter((item) => item.isPrimary)
            .map((item) => (
              <NavbarItem key={item.name}>
                <Link
                  href={item.href}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  {item.name}
                </Link>
              </NavbarItem>
            ))}
        </NavbarContent>

        <NavbarContent justify="end">
          <NavbarItem>
            <Link
              href="/get-started"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-medium text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </NavbarItem>
        </NavbarContent>

        {/* Mobile Menu Drawer */}
        <NavbarMenu
          className="pt-6 bg-white transition-transform duration-300 ease-in-out z-[1000] will-change-transform"
          style={{
            // The wrapper moves the NoticeBar and Navbar as one unit
            transform: trigger
              ? `translateY(-${noticebarHeight - 36}px)`
              : "translateY(38px)",
          }}
        >
          {menuItems.map((item, index) => (
            <NavbarMenuItem key={`${item.name}-${index}`}>
              <Link
                className="w-full text-4xl font-raleway py-2"
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                <TextAnimate animation="slideLeft" by="character">
                  {item.name}
                </TextAnimate>
              </Link>
            </NavbarMenuItem>
          ))}
        </NavbarMenu>
      </Navbar>
    </div>
  );
}
