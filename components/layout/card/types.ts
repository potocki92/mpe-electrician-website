import { ReactNode } from "react";

export interface BaseCardProps {
  children: ReactNode;
  className?: string;
}
/**
 * Props for CardTitle component.
 */
export interface CardTitleProps extends BaseCardProps {}

/**
 * Props for CardDescription component.
 */
export interface CardDescriptionProps extends BaseCardProps {}

/**
 * Props for CardIcon component.
 */
export interface CardIconProps {
  src: string;
  alt: string;
  className?: string;
}
