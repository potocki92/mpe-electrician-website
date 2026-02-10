"use client";
import { useEffect } from "react";

import { trackContactStep } from "@/lib/utils";
import { StepConfig } from "@/types/types";


export const useContactAnalytics = (step: StepConfig) => {
  useEffect(() => {
    trackContactStep(step);
  }, [step]);
};
