import { ComponentProps, forwardRef } from "react";

export const Radio = forwardRef<HTMLInputElement, ComponentProps<"input">>(
  ({ className, ...props }, ref) => (
    <input
      {...props}
      ref={ref}
      type="radio"
      className={`w-5 h-5 appearance-none rounded-full border border-white/10 
      bg-white/5 checked:bg-yellow-500 checked:border-yellow-500 relative
      after:content-[''] after:absolute after:inset-0 after:m-auto 
      after:w-2 after:h-2 after:rounded-full after:bg-black after:opacity-0 
      checked:after:opacity-100 focus:ring-2 focus:ring-yellow-500/40 
      cursor-pointer transition-all duration-200 ${className}`}
    />
  )
);

Radio.displayName = "Radio";
