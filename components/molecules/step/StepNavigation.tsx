import { Button } from "@/components/ui/button";
import { ContactButton } from "@/components/contact/atoms/ui";

export const ContactStepNavigation = ({
  step,
  isSubmitting,
  nextStep,
  prevStep,
}: any) => {
  return (
    <div className="flex gap-4 pt-4">
      {step > 1 && (
        <Button
          type="button"
          variant="outline"
          onClick={prevStep}
          className="flex-1"
        >
          Wstecz
        </Button>
      )}

      {step < 3 ? (
        <Button
          type="button"
          onClick={nextStep}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold"
        >
          Dalej
        </Button>
      ) : (
        <div className="flex-1">
          <ContactButton isSubmitting={isSubmitting} />
        </div>
      )}
    </div>
  );
};
