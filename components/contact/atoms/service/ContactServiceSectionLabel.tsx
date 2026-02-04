import { cn } from "@/lib/utils";

type ContactServiceSectionLabelProps = {
  icon: React.ReactNode;
  children: string;
  className?: string;
};

export const ContactServiceSectionLabel = ({
  icon,
  children,
  className,
}: ContactServiceSectionLabelProps) => {
  return (
    <p
      className={cn(
        "px-3 py-2 text-[9px] uppercase font-black tracking-widest flex items-center gap-2",
        className,
      )}
    >
      {icon}
      {children}
    </p>
  );
};
