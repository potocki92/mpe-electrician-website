import { z } from "zod";

export const ClientTypeEnum = z.enum(["private", "business"]);
export const PackageEnum = z.enum(["apartment", "developer", "commercial"]);
export const TimelineEnum = z.enum(
  ["asap", "this_month", "flexible", "quote_only"],
  {
    required_error: "Wybierz preferowany termin realizacji",
  },
);

const MAX_FILE_SIZE = 4 * 1024 * 1024; // leave room for multipart overhead
const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const ContactFormSchema = z.object({
  submissionId: z.string().uuid().optional(),
  clientType: ClientTypeEnum,

  packageId: PackageEnum.optional(),

  services: z.array(z.string().uuid()).max(20).default([]),

  location: z
    .string()
    .trim()
    .min(2, "Podaj miejscowość lub kod pocztowy")
    .max(120, "Lokalizacja jest za długa"),

  timeline: TimelineEnum.optional(),

  preferredDate: z
    .preprocess((val) => {
      if (!val) return null;
      if (val instanceof Date) return val;
      return new Date(val as string);
    }, z.date().nullable())
    .refine((value) => !value || !Number.isNaN(value.getTime()), {
      message: "Niepoprawna data",
    })
    .refine((value) => !value || value.getTime() >= Date.now() - 86_400_000, {
      message: "Data nie może być z przeszłości"
    })
    .optional(),

  message: z
    .string()
    .trim()
    .max(2000, "Wiadomość może mieć maksymalnie 2000 znaków")
    .optional(),

  attachments: z
    .instanceof(File)
    .optional()
    .nullable()
    .refine(
      (file) => !file || (file.size > 0 && file.size <= MAX_FILE_SIZE),
      "Plik jest pusty lub za duży (maks. 4 MB)",
    )
    .refine(
      (file) => !file || ACCEPTED_FILE_TYPES.includes(file.type),
      "Nieobsługiwany format pliku (PDF, JPG, PNG, WEBP)",
    ),

  name: z
    .string()
    .trim()
    .min(1, "Imię jest wymagane")
    .min(2, "Imię musi mieć co najmniej 2 znaki")
    .max(100, "Imię jest za długie"),

  phone: z
    .string()
    .trim()
    .min(1, "Numer telefonu jest wymagany")
    .min(9, "Numer telefonu jest za krótki")
    .max(20, "Numer telefonu jest za długi")
    .regex(/^\+?[0-9\s\-()]+$/, "Niepoprawny numer telefonu")
    .refine(value => { const length = value.replace(/\D/g, "").length; return length >= 9 && length <= 15; }, "Podaj poprawny numer telefonu (9–15 cyfr)"),

  email: z
    .string()
    .trim()
    .min(1, "Adres email jest wymagany")
    .max(255, "Adres email jest za długi")
    .email("Niepoprawny format email"),

  privacyPolicy: z.literal(true, {
    errorMap: () => ({ message: "Musisz zaakceptować politykę prywatności" }),
  }),
}).superRefine((value, ctx) => {
  if (!value.services.length && !(value.message?.trim().length)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["message"], message: "Wybierz usługę w pierwszym kroku lub opisz, czego potrzebujesz." });
  }
});

export const CONTACT_DEFAULT_VALUES: z.infer<typeof ContactFormSchema> = {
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
  privacyPolicy: false as unknown as true,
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
