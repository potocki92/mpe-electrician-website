"use client"
import { FooterListItem } from "../atoms/FooterListItem";

interface FooterServicesListProps {
  services: string[];
}

export function FooterServicesList({ services }: FooterServicesListProps) {
  return (
    <ul className="space-y-3">
      {services.map((service) => (
        <FooterListItem key={service}>{service}</FooterListItem>
      ))}
    </ul>
  );
}
