import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { LeadInsert } from "@/types/domain";

type MapToLeadParams = {
  formData: ContactFormValues;
  sessionId: string;
  attachmentUrl: string | null;
};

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
    package_id: formData.packageId ?? null,
    message: formData.message ?? null,
    file_url: attachmentUrl,
    session_id: sessionId,
    status: "new",
    created_at: new Date().toISOString(),
  };
}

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
    case "flexible":
      const setTwoWeeksLater = new Date(now.getTime());
      setTwoWeeksLater.setDate(setTwoWeeksLater.getDate() + 14);
      return setTwoWeeksLater.toISOString();
    default:
      return now.toISOString();
  }
};
