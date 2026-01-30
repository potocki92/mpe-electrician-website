import { NAVBAR_LINKS } from "@/constants/navbar";
import { Phone } from "lucide-react";

export const NavbarMobile = ({
  isOpen,
  onNavigate,
}: {
  isOpen: boolean;
  onNavigate: (id: string) => void;
}) => (
  <div
    className={`md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden transition-all duration-300 ${
      isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
    }`}
  >
    <div className="px-4 py-4 space-y-2">
      {NAVBAR_LINKS.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(link.id);
          }}
          className="cursor-pointer block w-full text-left px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors"
        >
          {link.label}
        </a>
      ))}
      <a
        href="tel:+48123456789"
        className="bg-primary text-sm text-primary-foreground flex items-center justify-center gap-2 px-4 py-3 h-9 shrink-0 font-semibold rounded"
      >
        <Phone className="w-4 h-4" />
        Zadzwoń teraz
      </a>
    </div>
  </div>
);
