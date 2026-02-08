'use client';

import { ReactNode } from 'react';
import { Drawer } from '@/components/molecules/drawer';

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
      
          <Drawer.Content open={open} onClose={() => onOpenChange(false)}>{children}</Drawer.Content>
        
    </Drawer>
  );
};