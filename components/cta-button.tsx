"use client";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "./ui/button";

const CONTACT_TELEPHONE_NUMBER =
  process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER;
export const CtaButton = ({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}) => {
  return (
    <div className="z-10 flex items-center gap-3">
      <Button
        onClick={() =>
          (window.location.href = `tel:${CONTACT_TELEPHONE_NUMBER}`)
        }
        className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90 gap-2 font-semibold cursor-pointer"
      >
        <Phone className="w-4 h-4" />
        Zadzwoń teraz
      </Button>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden p-2 text-foreground hover:bg-secondary rounded-lg transition-colors cursor-pointer"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>
    </div>
  );
};
