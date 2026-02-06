import { StepContextType } from "@/types/types";
import { createContext, useContext } from "react";

export const StepContext = createContext<StepContextType | null>(null);

export const useStepContext = () => {
  const context = useContext(StepContext);
  if (!context) {
    throw new Error("useStep must be used within a <Step> component");
  }
  return context;
};
