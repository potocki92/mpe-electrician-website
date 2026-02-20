import { cn } from "@/lib/utils";

import { BrandProps } from "./types";
import { BrandLogo, BrandSeparator, BrandText } from "./ui";

export const Brand = ({ className }: BrandProps) => {
  return (
    <div
      className={cn(
        "cursor-pointer group relative flex items-center gap-2 select-none",
        className,
      )}
    >
      <BrandLogo />
      <div className="flex items-center gap-2.5">
        <BrandSeparator />
        <BrandText />
      </div>
    </div>
  );
};
