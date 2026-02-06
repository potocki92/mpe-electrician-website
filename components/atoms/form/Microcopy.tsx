import { FieldError } from "react-hook-form";

type MicrocopyPrompt = {
  error?: FieldError;
  hint?: string;
};
export const Microcopy = ({ error, hint }: MicrocopyPrompt) => {
  return (
    <>
      {!error && hint && (
        <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </>
  );
};
