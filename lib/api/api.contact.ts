import { httpClient, ApiResponse } from "../httpClient";
import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";

export type ContactResponse = { lead: { id: string } };

/**
 * Submit contact form data to API.
 *
 * @param {ContactFormValues} data - Form values to submit
 * @returns {Promise<ApiResponse<ContactResponse>>} - API response with lead ID
 *
 * @example
 * const result = await submitContact({ name: "John", email: "a@b.com", services: [] });
 * if (result.success) console.log(result.data.lead.id);
 */
export const submitContact = async (data: ContactFormValues): Promise<ApiResponse<ContactResponse>> => {
  return httpClient<ContactResponse>("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};