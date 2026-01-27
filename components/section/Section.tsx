import { cn } from "@/lib/utils";
import { SectionBody, SectionHeader } from "./index";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerSize?: "default" | "narrow" | "wide";
}

const SectionRoot = ({
  children,
  id,
  className,
  containerSize = "default",
}: SectionProps) => {
  const containerClasses = {
    default: "max-w-6xl",
    narrow: "max-w-2xl",
    wide: "max-w-7xl",
  };

  return (
    <section
      id={id}
      className={cn("py-24 bg-[#0a0a0a] overflow-hidden", className)}
    >
        {children}
    </section>
  );
};

export const Section = Object.assign(SectionRoot, {
  Header: SectionHeader,
  Body: SectionBody,
});
