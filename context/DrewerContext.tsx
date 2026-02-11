"use client";

import React, { createContext, useState } from "react";

// Definiujemy co przechowuje context
interface DrawerContextType {
  isInputFocused: boolean;
  setInputFocus: (focused: boolean) => void;
}

// Sam context
export const DrawerContext = createContext<DrawerContextType | undefined>(
  undefined,
);

// Provider, który owinie nasz Root
export const DrawerProvider = ({ children }: { children: React.ReactNode }) => {
  const [isInputFocused, setIsInputFocused] = useState(false);

  // Funkcja, którą przekażemy do inputów
  const setInputFocus = (focused: boolean) => setIsInputFocused(focused);

  return (
    <DrawerContext.Provider value={{ isInputFocused, setInputFocus }}>
      {/* Przekazujemy stan focusu dalej, ale użyjemy go w Root */}
      <div data-input-focused={isInputFocused} className="h-full flex flex-col">
        {children}
      </div>
    </DrawerContext.Provider>
  );
};
