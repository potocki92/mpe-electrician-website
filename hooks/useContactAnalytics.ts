import { ContactStep } from "@/constants/contact";
import { trackContactStep } from "@/lib/utils";
import { useEffect } from "react";

export const useContactAnalytics = (step: ContactStep) => {
  useEffect(() => {
    trackContactStep(step);
  }, [step]);
};
