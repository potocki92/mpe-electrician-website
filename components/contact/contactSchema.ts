import { ContactStep } from "@/constants/contact";
import { z } from "zod";

export const StepServicesSchema = z.object({
  serviceType: z.array(z.string()).min(1),
  preferredDate: z.date(),
});
export const StepDetailsSchema = z.object({
  message: z.string().min(10),
  file: z.any().optional(),
});
export const StepContactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(9),
  privacyPolicy: z.literal(true),
});

export const ContactFormSchema = z.object({
  step: z.nativeEnum(ContactStep),

  serviceType: z.array(z.string()).optional(),
  preferredDate: z.date().optional(),

  message: z.string().optional(),
  file: z.any().optional(),

  name: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  privacyPolicy: z.boolean().optional(),
});