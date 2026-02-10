"use client"
import clsx from "clsx";

interface DrawerHandleProps {
  className?: string;
}

export const DrawerHandle = ({ className }: DrawerHandleProps) => (
  <div
    className="flex w-full items-center justify-center py-4"
    aria-hidden="true"
  >
    <div
      className={clsx(
        "h-1.5 w-12 shrink-0 rounded-full bg-zinc-300 transition-colors",
        "group-hover/drawer:bg-zinc-400 group-active/drawer:bg-zinc-500",
        className,
      )}
    />
  </div>
);
