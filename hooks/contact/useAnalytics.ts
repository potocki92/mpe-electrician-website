"use client";
import { useEffect } from "react";

import { trackContactStep } from "@/lib/analytics/client/tracking.client";
import { StepConfig } from "@/types/form-steps";

export const useContactAnalytics = (step: StepConfig) => {
  useEffect(() => {
    trackContactStep(step);
  }, [step]);
};
