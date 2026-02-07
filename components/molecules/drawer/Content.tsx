'use client';

import * as Drawer from 'vaul';
import { motion } from 'motion/react';
import { ReactNode } from 'react';
import {
  DrawerHandle,
  DrawerContainer,
} from '@/components/atoms/drawer';

interface DrawerContentProps {
  children: ReactNode;
}

export const DrawerContent = ({ children }: DrawerContentProps) => {
  return (
    <Drawer.Content asChild>
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-50"
        initial={false}
        animate={{
          y: 0,
        }}
        style={{
          transform: 'translateY(100%)',
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 30,
        }}
        data-state-open={{
          transform: 'translateY(0%)',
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