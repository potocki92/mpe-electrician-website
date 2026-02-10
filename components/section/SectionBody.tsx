"use client";
interface SectionBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionBody = ({ children, className }: SectionBodyProps) => {
  return <div className={className}>{children}</div>;
};