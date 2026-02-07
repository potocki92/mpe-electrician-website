'use client';

import * as Drawer from 'vaul';
import { motion } from 'motion/react';

export const DrawerOverlay = () => (
  <Drawer.Overlay asChild>
    <motion.div
      className="fixed inset-0 z-40 bg-black/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    />
  </Drawer.Overlay>
);