import { z } from "zod";

export const ClientTypeEnum = z.enum(["private", "business"]);
export const PackageEnum = z.enum(["apartment", "developer", "commercial"]);
export const TimelineEnum = z.enum([
  "asap",
  "this_month",
  "flexible",
  "quote_only",
]);

export const ContactFormSchema = z.object({
  clientType: ClientTypeEnum,
  packageId: PackageEnum.optional(),
  services: z.array(z.string()).default([]),
  location: z.string().min(2, "Podaj miejscowość lub kod pocztowy"),
  timeline: TimelineEnum,
  preferredDate: z.date().optional().nullable(),
  message: z.string().optional(),
  attachments: z.any().optional(),
  name: z.string().min(2, "Podaj swoje imię"),
  phone: z.string().min(9, "Numer telefonu jest za krótki"),
  email: z.string().email("Niepoprawny format email"),
  privacyPolicy: z.literal(true, {
    errorMap: () => ({ message: "Musisz zaakceptować politykę prywatności" }),
  }),
});

export const Step1Schema = ContactFormSchema.pick({
  clientType: true,
  packageId: true,
  services: true,
  location: true,
});

export const Step2Schema = ContactFormSchema.pick({
  timeline: true,
  preferredDate: true,
  message: true,
  attachments: true,
});

export const Step3Schema = ContactFormSchema.pick({
  name: true,
  phone: true,
  email: true,
  privacyPolicy: true,
});

export const STEP_DEFAULT_VALUES = [
  {
    clientType: "private",
    packageId: null,
    services: [],
    location: "",
  },
  {
    timeline: "",
    preferredDate: null,
    message: "",
    attachments: null,
  },
  {
    name: "",
    phone: "",
    email: "",
    privacyPolicy: false,
  },
];
