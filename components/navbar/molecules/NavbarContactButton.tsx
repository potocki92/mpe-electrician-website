"use client";

import { Phone } from "lucide-react";

import { cn } from "@/lib/utils";

const PHONE_NUMBER = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER || "";

export const NavbarContactButton = ({
  mobile = false,
}: {
  mobile?: boolean;
}) => {
  const baseClasses =
    "z-10 flex items-center justify-center gap-2 font-semibold rounded-md text-sm transition-colors";

  const mobileClasses = "w-full bg-primary text-primary-foreground px-4 py-3";
  const desktopClasses =
    "cursor-pointer hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-3";

  return (
    <a
      href={`tel:${PHONE_NUMBER}`}
      className={cn(baseClasses, mobile ? mobileClasses : desktopClasses)}
    >
      <Phone className="w-4 h-4" />
      Zadzwoń teraz
    </a>
  );
};
