import { z } from "zod";

import { ContactFormSchema } from "../contact_schema";

export type ContactFormValues = z.infer<typeof ContactFormSchema>;
export type ContactFormData = ContactFormValues;
