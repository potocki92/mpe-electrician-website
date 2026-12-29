import type { ContactFormValues } from "@/components/features/contact/contact_form/types";
import type { LeadInsert } from "@/types/domain";

type MapToLeadParams = {
  formData: ContactFormValues;
  submissionId: string;
  sessionId: string;
  serviceNames: string[];
  attachmentUrl: string | null;
};

export function mapContactToLeadInsert({ formData, submissionId, sessionId, serviceNames, attachmentUrl }: MapToLeadParams): LeadInsert {
  return {
    id: submissionId,
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    location: formData.location,
    client_type: formData.clientType,
    service_type: serviceNames,
    // Preserve the actual choice; do not make up a scheduled calendar date.
    preferred_date: formData.preferredDate ? formData.preferredDate.toISOString().slice(0, 10) : null,
    timeline: formData.timeline ?? null,
    package: formData.packageId ?? null,
    message: formData.message ?? null,
    file_url: attachmentUrl,
    session_id: sessionId,
    status: "new",
    created_at: new Date().toISOString(),
  };
}
