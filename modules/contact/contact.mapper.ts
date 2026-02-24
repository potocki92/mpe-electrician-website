import type { ContactFormValues } from "@/components/features/contact/contact_form/types";
import { LeadInsert } from "@/types/domain";

type MapToLeadParams = {
  formData: ContactFormValues;
  sessionId: string;
  attachmentUrl: string | null;
};

/**
 * Mapuje zwalidowane dane formularza kontaktowego do modelu `LeadInsert`.
 *
 * @param params - Dane źródłowe formularza, identyfikator sesji i URL załącznika.
 * @returns Obiekt gotowy do zapisu w bazie danych.
 */
export function mapContactToLeadInsert({
  formData,
  sessionId,
  attachmentUrl,
}: MapToLeadParams): LeadInsert {
  return {
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    location: formData.location,
    client_type: formData.clientType,
    service_type: formData.services,
    preferred_date: mapTimelineToPreferredDate(formData.timeline),
    package: formData.packageId ?? null,
    message: formData.message ?? null,
    file_url: attachmentUrl,
    session_id: sessionId,
    status: "new",
    created_at: new Date().toISOString(),
  };
}

/**
 * Przekształca wartość osi czasu formularza na konkretną datę preferowaną.
 *
 * @param timeline - Deklarowany horyzont realizacji zgłoszenia.
 * @returns Data ISO wykorzystywana przy zapisie leada.
 */
const mapTimelineToPreferredDate = (
  timeline?: ContactFormValues["timeline"],
): string => {
  const now = new Date();
  switch (timeline) {
    case "asap":
      return now.toISOString();
    case "this_month": {
      const nextMonth = new Date(now.getTime());
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      return nextMonth.toISOString();
    }
    case "flexible": {
      const setTwoWeeksLater = new Date(now.getTime());
      setTwoWeeksLater.setDate(setTwoWeeksLater.getDate() + 14);
      return setTwoWeeksLater.toISOString();
    }
    default:
      return now.toISOString();
  }
};
