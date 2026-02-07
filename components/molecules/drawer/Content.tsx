'use client';

import * as Drawer from 'vaul';
import { ReactNode } from 'react';
import { DrawerHandle } from '@/components/atoms/drawer';
import { DrawerContainer } from '@/components/atoms/drawer';

interface DrawerContentProps {
  children: ReactNode;
}

export const DrawerContent = ({ children }: DrawerContentProps) => {
  return (
    <Drawer.Content asChild>
      <DrawerContainer>
        <DrawerHandle />
        {children}
      </DrawerContainer>
    </Drawer.Content>
  );
};