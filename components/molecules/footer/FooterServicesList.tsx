"use client";

import { FooterListItem } from "@/components/atoms/footer";
import type { FooterServicesListProps } from "./types";

/**
 * FooterServicesList
 *
 * Molecule that renders a list of services in the footer.
 * Uses atom FooterListItem for each service.
 */
export const FooterServicesList = ({ services }: FooterServicesListProps) => {
  return (
    <ul className="space-y-3">
      {services.map((service) => (
        <FooterListItem key={service}>{service}</FooterListItem>
      ))}
    </ul>
  );
}