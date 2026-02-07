'use client';

import { DrawerButton, DrawerIcon } from '@/components/atoms/drawer'

interface DrawerTriggerProps {
  onClick: () => void;
}

export const DrawerTrigger = ({ onClick }: DrawerTriggerProps) => {
  return (
    <DrawerButton onClick={onClick} aria-label="Open menu">
      <DrawerIcon />
    </DrawerButton>
  );
};