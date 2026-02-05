import { StepOne, StepTwo, StepThree } from "./index";

export const CONTACT_STEPS_CONFIG = [
  { id: 1, component: StepOne, fields: ["serviceType", "preferredDate"] },
  { id: 2, component: StepTwo, fields: ["message", "file"] },
  { id: 3, component: StepThree, fields: ["name", "email", "phone", "privacyPolicy"] },
];