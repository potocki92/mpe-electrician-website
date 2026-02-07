'use client';

import * as Drawer from 'vaul';
import { motion, useDragControls } from 'motion/react';
import { ReactNode } from 'react';
import {
  DrawerHandle,
  DrawerContainer,
} from '@/components/atoms/drawer';

interface DrawerContentProps {
  children: ReactNode;
  onClose: () => void;
}

export const DrawerContent = ({
  children,
  onClose,
}: DrawerContentProps) => {
  const dragControls = useDragControls();

  return (
    // Dodano `asChild`, aby połączyć Drawer.Content z motion.div
    <Drawer.Content asChild className="fixed bottom-0 left-0 right-0 z-50">
      <motion.div
        drag="y"
        dragControls={dragControls}
        dragConstraints={{ top: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120) onClose();
        }}
        // Ustawiamy stan początkowy na 100% wysokości (schowany na dole)
        initial={{ y: '100%' }}
        // Animujemy do 0 (widoczny)
        animate={{ y: 0 }}
        exit={{ y: '100%' }} // Opcjonalnie: animacja wyjścia
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 30,
        }}
        className="touch-pan-y will-change-transform outline-none" // outline-none usuwa obramowanie focusu vaul
      >
        <DrawerContainer>
          <DrawerHandle />
          {children}
        </DrawerContainer>
      </motion.div>
    </Drawer.Content>
  );
};