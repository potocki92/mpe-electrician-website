'use client';

import * as Drawer from 'vaul';
import { motion } from 'motion/react';
import { ReactNode } from 'react';
import {
    DrawerContainer,
  DrawerHandle,
} from '@/components/atoms/drawer';

interface DrawerContentProps {
  children: ReactNode;
}

export const DrawerContent = ({ children }: DrawerContentProps) => {
  return (
    <Drawer.Content asChild>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 30,
        }}
      >
        <DrawerContainer>
          <DrawerHandle />
          {children}
        </DrawerContainer>
      </motion.div>
    </Drawer.Content>
  );
};