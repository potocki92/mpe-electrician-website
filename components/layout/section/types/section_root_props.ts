import { ReactNode, RefObject } from "react";

export interface SectionRootProps {
  children: ReactNode;
  ref?: RefObject<HTMLElement | null>;
  id?: string;
  className?: string;
}
