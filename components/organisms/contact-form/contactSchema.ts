// import { z } from "zod";

// // ENUMY
// export const ClientTypeEnum = z.enum(["private", "business"]);
// export const PackageEnum = z.enum(["apartment", "developer", "commercial"]);
// export const TimelineEnum = z.enum(["asap", "this_month", "flexible", "quote_only"]);

// // KROK 1
// export const Step1Schema = z.object({
//   clientType: ClientTypeEnum,
//   packageId: PackageEnum.optional(),
//   services: z.array(z.string()).default([]),
//   location: z.string().min(2, "Podaj miejscowość lub kod pocztowy"),
// });

// // KROK 2
// export const Step2Schema = z.object({
//   timeline: TimelineEnum,
//   preferredDate: z.date().optional().nullable(),
//   message: z.string().optional(),
//   attachments: z.any().optional(),
// }).superRefine((data, ctx) => {
//   if (data.timeline === "this_month" && !data.preferredDate) {
//     ctx.addIssue({
//       path: ["preferredDate"],
//       message: "Wybierz preferowaną datę",
//       code: z.ZodIssueCode.custom,
//     });
//   }
// });

// // KROK 3
// export const Step3Schema = z.object({
//   name: z.string().min(2, "Podaj swoje imię"),
//   phone: z.string().min(9, "Numer telefonu jest za krótki"),
//   email: z.string().email("Niepoprawny format email"),
//   privacyPolicy: z.literal(false, {
//     errorMap: () => ({ message: "Musisz zaakceptować politykę prywatności" }),
//   }),
// });

// // TABLICA KROKÓW
// export const STEP_SCHEMAS = [Step1Schema, Step2Schema, Step3Schema] as const;

// // 🔹 Poprawny typ formularza (połączenie wszystkich kroków)
// export type ContactFormSchema = z.infer<typeof Step1Schema> &
//   z.infer<typeof Step2Schema> &
//   z.infer<typeof Step3Schema>;
