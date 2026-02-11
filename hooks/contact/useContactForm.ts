"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
import { useContactSubmit } from "@/hooks/contact";
import { ContactFormData } from "@/types/types";

/**
 * Configuration object for {@link useContactForm}.
 *
 * Defines optional lifecycle callbacks triggered after
 * successful form submission.
 */
interface UseContactFormProps {
  /**
   * Callback executed after successful submission
   * and before success modal state is set.
   *
   * Common use case:
   * - Closing a parent modal
   * - Closing a drawer
   * - Navigating away
   */
  onSuccessClose?: () => void;
  /**
   * Callback executed after successful submission.
   *
   * Intended for:
   * - Analytics tracking
   * - Toast notifications
   * - Global state updates
   * - Side effects outside this hook
   */
  onSuccess?: () => void;
}
/**
 * `useContactForm` is a high-level orchestration hook responsible for:
 *
 * - Managing contact form state via `react-hook-form`
 * - Integrating Zod schema validation
 * - Handling async submission flow
 * - Resetting form state after success
 * - Executing optional success callbacks
 * - Controlling success modal visibility
 *
 * This hook encapsulates complete contact form business logic
 * and exposes a clean API for UI-layer consumption.
 *
 * ---
 *
 * @remarks
 * - Validation is powered by `zodResolver(ContactFormSchema)`
 * - Form mode is set to `"onChange"` for real-time validation feedback
 * - `shouldUnregister` is enabled to properly clean up unmounted fields
 * - Default values are initialized for controlled, predictable state
 * - Success modal visibility is fully controlled inside the hook
 *
 * ---
 *
 * @param props - Optional configuration object
 * @param props.onSuccessClose - Lifecycle callback executed before modal is shown
 * @param props.onSuccess - Lifecycle callback executed after successful submission
 *
 * ---
 *
 * @returns An object containing:
 *
 * - `form` — Fully configured `react-hook-form` instance
 * - `showModal` — Boolean controlling success modal visibility
 * - `setShowModal` — State setter for modal control
 * - `handleSubmit` — Async submission handler
 *
 * ---
 *
 * @throws Will not throw directly.
 * Submission errors should be handled inside `useContactSubmit`.
 *
 * ---
 *
 * @example
 * ```tsx
 * const {
 *   form,
 *   handleSubmit,
 *   showModal,
 *   setShowModal,
 * } = useContactForm({
 *   onSuccessClose: () => closeDrawer(),
 *   onSuccess: () => analytics.track("contact_form_submitted"),
 * });
 *
 * <form onSubmit={form.handleSubmit(handleSubmit)}>
 *   <input {...form.register("email")} />
 *   <button type="submit">Submit</button>
 * </form>
 *
 * {showModal && <SuccessModal onClose={() => setShowModal(false)} />}
 * ```
 *
 * ---
 *
 * @see {@link useContactSubmit}
 * @see {@link ContactFormSchema}
 *
 * @public
 */
export const useContactForm = ({
  onSuccessClose,
  onSuccess,
}: UseContactFormProps = {}) => {
  const [showModal, setShowModal] = useState(false);
  const { onSubmit } = useContactSubmit();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onChange",
    shouldUnregister: true,
    defaultValues: {
      services: [],
      privacyPolicy: true,
      clientType: "private",
      preferredDate: null,
    },
  });

  const handleSubmit = async (data: ContactFormData) => {
    const ok = await onSubmit(data);

    if (!ok) return;

    form.reset();
    onSuccessClose?.();
    onSuccess?.();
    setShowModal(true);
  };

  return {
    form,
    showModal,
    setShowModal,
    handleSubmit,
  };
};
