import dynamic from "next/dynamic";

export const ContactStepOne = dynamic(
  () => import("../../../organisms/contact-form/ContactStepOne"),
  {
    ssr: false,
  },
);

export const ContactStepTwo = dynamic(
  () => import("../../../organisms/contact-form/ContactStepTwo"),
  {
    ssr: false,
  },
);

export const ContactStepThree = dynamic(
  () => import("../../../organisms/contact-form/ContactStepThree"),
  {
    ssr: false,
  },
);
