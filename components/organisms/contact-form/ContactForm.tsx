"use client";

import { ContactThankYouModal } from "@/components/molecules/ContactThankYouModal";
import { useContactForm } from "@/hooks/contact/useContactForm";
import { useContactSteps } from "@/hooks/contact/useContactSteps";
import { usePortalTarget } from "@/hooks/contact/usePortalTarget";

import { ContactFormLayout } from "./ContactFormLayout";

interface ContactFormProps {
  onSuccessClose?: () => void;
  portalTargetId?: string;
}

export const ContactForm = ({
  onSuccessClose,
  portalTargetId,
}: ContactFormProps) => {
  const portalElement = usePortalTarget(portalTargetId);

  const { form, showModal, setShowModal, handleSubmit } = useContactForm({
    onSuccessClose,
  });

  const { stepControls, renderStep } = useContactSteps(form);

  return (
    <ContactFormLayout
      form={form}
      stepControls={stepControls}
      renderStep={renderStep}
      onSubmit={handleSubmit}
      portalElement={portalElement}
    >
      <ContactThankYouModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </ContactFormLayout>
  );
};
