import { StepTitle } from "@/components/atoms/step/StepTitle";
import { forwardRef } from "react";

type PolymorphicProps<E extends React.ElementType> = {
  as?: E;
  children?: React.ReactNode;
};

type StepRootProps<E extends React.ElementType> = PolymorphicProps<E> &
  Omit<React.ComponentPropsWithoutRef<E>, keyof PolymorphicProps<E>>;

export const StepRoot = <E extends React.ElementType = "section">({
  as,
  children,
  ...props
}: StepRootProps<E>) => {
  const Component = as ?? "section";

  return (
    <Component
      {...props}
      className="max-w-2xl mx-auto p-8 mb-15 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl"
    >
      {children}
    </Component>
  );
};

type StepComponent = typeof StepRoot & {
  StepTitle: typeof StepTitle;
};

const Step = StepRoot as StepComponent;
Step.StepTitle = StepTitle;

export { Step };
