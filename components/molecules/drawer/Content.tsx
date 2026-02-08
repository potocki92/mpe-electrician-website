'use client';

import * as Drawer from 'vaul';
import { motion, useDragControls } from 'motion/react';
import { ReactNode, useState } from 'react';
import {
  DrawerHandle,
  DrawerContainer,
} from '@/components/atoms/drawer';

interface DrawerContentProps {
  open: boolean;
  children: ReactNode;
  onClose: () => void;
}

/* SNAP POINTS */
const SNAP = {
  FULL: 0,
  PEEK: 0.4,
  CLOSE: 1,
};

/* VELOCITY THRESHOLDS */
const VELOCITY_CLOSE = 1200;
const VELOCITY_OPEN = -1200;

export const DrawerContent = ({
  open,
  children,
  onClose,
}: DrawerContentProps) => {
  const dragControls = useDragControls();
  const [snap, setSnap] = useState<'FULL' | 'PEEK'>('FULL');
  return (
    // Dodano `asChild`, aby połączyć Drawer.Content z motion.div
    <Drawer.Content asChild className="fixed bottom-0 left-0 right-0 z-50">
      <motion.div
      initial={{ y: '100%'}}
        animate={{ y: open ? `${SNAP[snap] * 100}%` : '100%'}}
        exit={{ y: '100%'}}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 30,
        }}
        drag="y"
        dragControls={dragControls}
        dragConstraints={{ top: 0 }}
        dragElastic={0.2}onDragEnd={(_, info) => {
          const vh = window.innerHeight;
          const y = info.point.y;
          const velocity = info.velocity.y;

          /* 🚀 VELOCITY FIRST */
          if (velocity > VELOCITY_CLOSE) {
            onClose();
            return;
          }

          if (velocity < VELOCITY_OPEN) {
            setSnap('FULL');
            return;
          }

          /* 📍 POSITION BASED SNAP */
          if (y > vh * 0.75) {
            onClose();
          } else if (y > vh * 0.35) {
            setSnap('PEEK');
          } else {
            setSnap('FULL')
          }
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