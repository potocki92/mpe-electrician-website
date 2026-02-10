"use client";
import { ReactNode } from "react";

export type StepMap = Record<number, ReactNode>;

export const useStepRender = (currentStep: number, steps: StepMap) => {
  const renderStep = () => {
    return steps[currentStep] || null;
  };

  return { renderStep };
};