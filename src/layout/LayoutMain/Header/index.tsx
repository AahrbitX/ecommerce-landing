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

type HeaderProps = {
  noticebar: null | NoticeBarProps["item"];
};

export function Header({ noticebar }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Logic to hide notice bar on scroll
  const trigger = useScrollTrigger({
    threshold: noticebarHeight,
  });

  // Menu items for the controlled navbar
  const menuItems = [
    { name: "Features", href: "/features" },
    { name: "Tech Stack", href: "/features#tech" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <div
      className="fixed top-0 right-0 left-0  w-full transition-transform duration-300 ease-in-out z-1000"
      style={{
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
              {/* Replace with your <Logo /> */}
              <span className="font-bold text-inherit text-lg tracking-tight">
                AahrbitX&deg;
              </span>
            </Link>
          </NavbarBrand>
        </NavbarContent>

        {/* PC Navigation Links */}
        <NavbarContent className="hidden sm:flex gap-8" justify="center">
          {menuItems.map((item) => (
            <NavbarItem key={item.name}>
              <Link
                color="foreground"
                href={item.href}
                className="text-sm font-medium"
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
              className="bg-primary text-primary-foreground px-4 py-2 rounded-medium text-sm font-medium"
            >
              Get Started
            </Link>
          </NavbarItem>
        </NavbarContent>

        <NavbarMenu
          className="pt-6 z-1000 transition-transform duration-300 ease-in-out "
          style={{
            transform: trigger
              ? `translateY(-${noticebarHeight}px)`
              : "translateY(0)",
          }}
        >
          {menuItems.map((item, index) => (
            <NavbarMenuItem key={`${item}-${index}`}>
              <Link
                className="w-full text-lg py-2"
                color="foreground"
                href={item.href}
                onClick={() => setIsMenuOpen(false)} // Close menu on click
              >
                {item.name}
              </Link>
            </NavbarMenuItem>
          ))}
        </NavbarMenu>
      </Navbar>
    </div>
  );
}
