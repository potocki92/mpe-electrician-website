import { DrawerLine } from './Line';

interface DrawerIconProps {
  lines?: number;
}

export const DrawerIcon = ({ lines = 3 }: DrawerIconProps) => {
  return (
    <span className="flex flex-col gap-1">
      {Array.from({ length: lines }).map((_, i) => (
        <DrawerLine key={i} />
      ))}
    </span>
  );
};