"use client"
import React from "react";

interface FooterSectionProps {
  title: string;
  children: React.ReactNode;
}
export const FooterSection = ({ title, children }: FooterSectionProps) => (
  <div>
    <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
      {title}
    </h4>
    {children}
  </div>
);
