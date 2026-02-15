import { z } from "zod";

export const ClientTypeEnum = z.enum(["private", "business"]);
export const PackageEnum = z.enum(["apartment", "developer", "commercial"]);
export const TimelineEnum = z.enum(
  ["asap", "this_month", "flexible", "quote_only"],
  {
    required_error: "Wybierz preferowany termin realizacji",
  },
);
export const ContactFormSchema = z.object({
  clientType: ClientTypeEnum,
  packageId: PackageEnum.optional(),
  services: z.array(z.string()).default([]),
  location: z.string().min(2, "Podaj miejscowość lub kod pocztowy"),
  timeline: TimelineEnum,
  preferredDate: z.date().optional().nullable(),
  message: z.string().optional(),
  attachments: z.any().optional(),
  name: z
    .string()
    .trim()
    .min(1, "Imię jest wymagane")
    .min(2, "Imię musi mieć co najmniej 2 znaki"),
  phone: z
    .string()
    .trim()
    .min(1, "Numer telefonu jest wymagany")
    .regex(/^[0-9+\s-]{9,}$/, "Niepoprawny numer telefonu"),

  email: z
    .string()
    .trim()
    .min(1, "Adres email jest wymagany")
    .email("Niepoprawny format email"),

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

export const STEP_DEFAULT_VALUES = 
  {
    clientType: "private",
    packageId: undefined,
    services: [],
    location: "",
    timeline: undefined,
    preferredDate: null,
    message: "",
    attachments: undefined,
    name: "",
    phone: "",
    email: "",
    privacyPolicy: false,
  };

export const CONTACT_STEPS = [
  {
    fields: ["clientType", "packageId", "services", "location"] as const,
  },
  {
    fields: ["timeline", "preferredDate", "message", "attachments"] as const,
  },
  {
    fields: ["name", "phone", "email", "privacyPolicy"] as const,
  },
];

