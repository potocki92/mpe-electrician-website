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
      <DrawerContainer>
        <DrawerHandle />
        {children}
      </DrawerContainer>
    </Drawer.Content>
  );
};