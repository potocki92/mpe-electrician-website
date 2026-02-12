import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
/**
 * Combines class names with Tailwind merge support.
 */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));
