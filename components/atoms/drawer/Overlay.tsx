'use client';

import * as Drawer from 'vaul';
import { motion } from 'motion/react';

export const DrawerOverlay = () => (
  <Drawer.Overlay className="fixed inset-0 z-40 bg-black/40" >
    <motion.div
      className="fixed inset-0 z-40 bg-black/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}/>
  </Drawer.Overlay>
);