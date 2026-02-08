import { hasSubscribers } from "diagnostics_channel";
import { z } from "zod";

const ClientTypeEnum = z.enum(["private", "business"]);
const PackageEnum = z.enum(["apartment", "developer", "commercial"]);

export const ContactFormSchema = z
  .object({
    // STEP 1 — ZAKRES
    clientType: ClientTypeEnum,
    packageId: PackageEnum.optional(),
    services: z.array(z.string()).default([]),
    location: z.string().min(2, "Podaj miejscowość lub kod pocztowy"),

    // STEP 2 — SZCZEGÓŁY
    timeline: z.enum(["asap", "this_month", "flexible", "quote_only"], {
      errorMap: () => ({ message: "Wybierz przewidywany termin realizacji" }),
    }),
    preferredDate: z.date().optional().nullable(),
    message: z.string().optional(),
    attachments: z.any().optional(),

    // STEP 3 — KONTAKT
    name: z.string().min(2, "Podaj swoje imię"),
    phone: z.string().min(9, "Numer telefonu jest za krótki"),
    email: z.string().email("Niepoprawny format email"),
    privacyPolicy: z.literal(true, {
      errorMap: () => ({
        message: "Musisz zaakceptować politykę prywatności",
      }),
    }),
  })
  .superRefine((data, ctx) => {
    // ❗ MUSI być pakiet LUB usługa
    const hasServices = data.services.length > 0 && data.services[0] !== "";
    if (!data.packageId && hasServices) {
      ctx.addIssue({
        path: ["services"],
        message: "Wybierz pakiet lub co najmniej jedną usługę",
        code: z.ZodIssueCode.custom,
      });
    }

    // ❗ Data tylko jeśli timeline tego wymaga
    if (data.timeline === "this_month" && !data.preferredDate) {
      ctx.addIssue({
        path: ["preferredDate"],
        message: "Wybierz preferowaną datę",
        code: z.ZodIssueCode.custom,
      });
    }
  });
