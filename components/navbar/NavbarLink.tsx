import { useNavbar } from "@/hooks/useNavbar";
import { cn } from "@/lib/utils";
import { NavLinkProps } from "@/types/types";

export const NavbarLink = ({
  id,
  label,
  className,
  isMobile,
}: NavLinkProps) => {
  const { closeMobileMenu } = useNavbar();
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    closeMobileMenu();
  };

  if (isMobile) {
    return (
      <a
        href={`#${id}`}
        onClick={handleClick}
        className={cn(
          "cursor-pointer block w-full text-left px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors",
          className,
        )}
      >
        {label}
      </a>
    );
  }
  return (
    <a
      href={`#${id}`}
      onClick={handleClick}
      className={cn(
        "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group cursor-pointer",
        className,
      )}
    >
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
    </a>
  );
};
