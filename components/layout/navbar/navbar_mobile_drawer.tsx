"use client";
import { MessageCircle, Phone } from "lucide-react";

import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { useActiveSection } from "@/components/layout/navbar/hooks/useActiveSection";

import { NAVBAR_LINKS } from "./constants/navbar";
import { NavbarMobileLink } from "./navbar_mobile_link";

export const NavbarMobileDrawer = () => {
  const { getLink } = useWhatsAppLink();
  const activeSection = useActiveSection(NAVBAR_LINKS.map((link) => link.id));
  return (
    <nav aria-label="Nawigacja mobilna" className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-3 px-5 py-7">
      {NAVBAR_LINKS.map((link) => (
        <NavbarMobileLink
          key={link.id}
          href={`#${link.id}`}
          {...link}
          isActive={activeSection === link.id}
        />
      ))}
      <div className="mt-auto grid gap-3 pt-8">
        <a
          href={`tel:${process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER}`}
          className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-primary font-bold text-primary-foreground"
        >
          <Phone size={20} aria-hidden="true" />
          Zadzwoń teraz
        </a>
        <a
          href={getLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center gap-3 rounded-xl border border-border bg-secondary font-semibold text-foreground"
        >
          <MessageCircle size={21} className="text-[#25D366]" aria-hidden="true" />
          Napisz na WhatsApp
        </a>
      </div>
    </nav>
  );
};
