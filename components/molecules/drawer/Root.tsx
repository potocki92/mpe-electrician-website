'use client';

import * as Drawer from 'vaul';
import { ReactNode } from 'react';
import { DrawerOverlay } from '@/components/atoms/drawer';

interface DrawerRootProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

export const DrawerRoot = ({
  open,
  onOpenChange,
  children,
}: DrawerRootProps) => {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <DrawerOverlay />
        {children}
      </Drawer.Portal>
    </Drawer.Root>
  );
};