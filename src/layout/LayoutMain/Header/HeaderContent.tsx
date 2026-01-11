import { useState } from "react";
import {
  Link,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarMenuToggle,
} from "@heroui/react";
import { Icon } from "@iconify/react";

type HeaderContentProps = {
  noticebarHidden?: boolean;
};

export function HeaderContent({ noticebarHidden }: HeaderContentProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Navbar
      classNames={{
        item: "data-[active=true]:text-primary",
        wrapper: "max-w-8xl justify-between px-4 sm:px-6",
        toggle: "sm:hidden",
      }}
      height="60px"
      isBordered
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      <div className="flex flex-1 items-center justify-center sm:flex-none">
        {/* Logo */}
        <NavbarBrand className="mx-2 flex items-center gap-2">
          <Link href="/" className="hidden sm:flex">
            {/* <Logo /> */}
            <span className="mx-2 font-semibold text-foreground">
              AahrbitX&deg;
            </span>
          </Link>
          {/* <SearchButton simple variant="light" className="sm:hidden" /> */}
          <NavbarMenuToggle
            icon={(isOpen: boolean) => {
              return (
                <Icon
                  icon={
                    isOpen ? "line-md:close" : "solar:hamburger-menu-linear"
                  }
                  width="24"
                  height="24"
                />
              );
            }}
          />
        </NavbarBrand>
        {/* PC Menus */}
        <NavbarContent
          className="hidden gap-4 sm:flex"
          justify="start"
        ></NavbarContent>
      </div>
      {/* Mobile centered logo */}
      <Link href="/" className="sm:hidden">
        {/* <Logo /> */}
      </Link>
      {/* Right Content */}
      <NavbarContent
        className="ml-auto hidden max-w-fit flex-1 items-center gap-1 md:flex"
        justify="end"
      ></NavbarContent>
    </Navbar>
  );
}
