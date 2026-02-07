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
    <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50">
      <motion.div
        drag="y"
        dragControls={dragControls}
        dragConstraints={{ top: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120) onClose();
        }}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 30,
        }}
        className="touch-pan-y will-change-transform"
      >
        <DrawerContainer>
          <DrawerHandle />
          {children}
        </DrawerContainer>
      </motion.div>
    </Drawer.Content>
  );
};