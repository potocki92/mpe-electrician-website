'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface DrawerButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const DrawerButton = ({
  children,
  className = '',
  ...props
}: DrawerButtonProps) => {
  return (
    <button
      {...props}
      className={`md:hidden flex ${className}`}
    >
      {children}
    </button>
  );
};