'use client';

import * as Drawer from 'vaul';
import { ReactNode, useEffect } from 'react';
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
  
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open])
;
return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} shouldScaleBackground snapPoints={[0.4, 1]} activeSnapPoint={0.4}>
      <Drawer.Portal>
        <DrawerOverlay />
        {children}
      </Drawer.Portal>
    </Drawer.Root>
  );
};