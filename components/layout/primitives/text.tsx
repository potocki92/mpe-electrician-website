"use client";

import React from "react";

import { cn } from "@/lib/utils";

interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export const Text = ({ children, className, ...props }: TextProps) => {
  return (
    <span className={cn(className)} {...props}>
      {children}
    </span>
  );
};
