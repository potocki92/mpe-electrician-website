'use client';

import { ReactNode } from 'react';
import { Drawer } from '@/components/molecules/drawer';
import { AnimatePresence } from 'motion/react';

interface MobileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

export const MobileDrawer = ({
  open,
  onOpenChange,
  children,
}: MobileDrawerProps) => {

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Drawer.Content open={open} onClose={() => onOpenChange(false)}>{children}</Drawer.Content>
        )}
      </AnimatePresence>
    </Drawer>
  );
};