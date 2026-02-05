import { Controller, useFormContext } from "react-hook-form";
import { ContactFormData } from "@/types/types";
import { ContactCalendar } from "@/components/contact/molecules/navigation";
import { ServiceSelect } from "@/components/organisms/ServiceSelect";
import { Form } from "@/components/molecules/form";
import { Step } from "@/components/molecules/step";
import { STEP_CONTENT } from "@/constants/steps";

const { TITLE, LEGEND } = STEP_CONTENT.STEP_ONE;
const ContactStepOne = () => {
  const { control } = useFormContext<ContactFormData>();
  return (
    <Form.Fieldset legend={LEGEND}>
      <Step.Title>{TITLE}</Step.Title>

      <Controller
        control={control}
        name="serviceType"
        render={({ field }) => (
          <ServiceSelect value={field.value} onChange={field.onChange} />
        )}
      />

      <Form.FieldWrapper>
        <Controller
          control={control}
          name="preferredDate"
          render={({ field }) => (
            <ContactCalendar value={field.value} onChange={field.onChange} />
          )}
        />
      </Form.FieldWrapper>
    </Form.Fieldset>
  );
};
export default ContactStepOne;
