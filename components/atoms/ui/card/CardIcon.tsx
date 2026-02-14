"use client";

import Image from "next/image";
import { CardIconProps } from "./types";
import { cn } from "@/lib/utils";

/**
 * CardIcon
 *
 * Displays an icon/image in card components.
 */
export const CardIcon = ({ src, alt, className }: CardIconProps) => (
  <div className={cn("relative flex items-center", className)}>
    <Image src={src} alt={alt} width={64} height={64} className="object-contain" />
  </div>
);