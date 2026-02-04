type ContactStepIndicatorProps = {
  step: number;
  totalSteps?: number;
};
export const ContactStepIndicator = ({
  step,
  totalSteps = 3,
}: ContactStepIndicatorProps) => {
  return (
    <div className="flex justify-between mb-8 px-2">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const s = i + 1;
        return (
          <div
            key={s}
            className={`h-2 flex-1 mx-1 rounded-full transition-colors duration-300 ${
              s <= step ? "bg-yellow-500" : "bg-white/10"
            }`}
          />
        );
      })}
    </div>
  );
};
