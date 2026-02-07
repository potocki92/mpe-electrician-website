interface DrawerLineProps {
  className?: string;
}

export const DrawerLine = ({ className = '' }: DrawerLineProps) => (
  <span className={`h-0.5 w-6 bg-black ${className}`} />
);