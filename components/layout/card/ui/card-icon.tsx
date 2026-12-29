"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";

import { CardIconProps } from "../types";

/**
 * Pure visual card icon component.
 */
export const CardIcon = ({ src, alt, className }: CardIconProps) => (
  <div className={cn("relative flex items-center", className)}>
    <Image
      src={src}
      alt={alt}
      width={64}
      height={64}
      className="object-contain"
    />
  </div>
);
