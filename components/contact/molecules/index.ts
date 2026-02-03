import dynamic from "next/dynamic";

export const ContactStepOne = dynamic(() => import("./ContactStepOne"), {
  ssr: false,
});

export const ContactStepTwo = dynamic(() => import("./ContactStepTwo"), {
  ssr: false,
});

export const ContactStepThree = dynamic(() => import("./ContactStepThree"), {
  ssr: false,
});
