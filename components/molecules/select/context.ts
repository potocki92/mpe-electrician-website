"use client";
import { createContext, useContext } from "react";

type SelectContextType = {
  selectedIds: string[];
  onToggle: (id: string) => void;
  container?: HTMLElement | null;
};

export const SelectContext = createContext<SelectContextType | null>(null);

export const useSelectContext = () => {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error("Select components must be wrapped in <Select />");
  }
  return context;
};
