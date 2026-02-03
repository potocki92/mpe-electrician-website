import { useState } from "react";
import { ContactFormData } from "@/types/types";
import { useServiceContext } from "@/context/ServiceContext";
import { useContactSubmit } from "@/hooks/useContactSubmit";

export const useContactFormSubmit = () => {
  const { setServices } = useServiceContext();
  const { onSubmit } = useContactSubmit();

  const [isSuccess, setIsSuccess] = useState(false);

  const submit = async (data: ContactFormData) => {
    const success = await onSubmit(data);

    if (success) {
      setServices([]);
      setIsSuccess(true);
    }

    return success;
  };

  const resetSubmitState = () => setIsSuccess(false);

  return {
    submit,
    isSuccess,
    resetSubmitState,
  };
}
