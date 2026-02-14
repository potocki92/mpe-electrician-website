import { ReactNode } from "react";

export interface BaseCardProps {
  children: ReactNode;
  className?: string;
}
/**
 * Props for CardTitle atom.
 */
export interface CardTitleProps extends BaseCardProps {}

/**
 * Props for CardDescription atom.
 */
export interface CardDescriptionProps extends BaseCardProps {}

/**
 * Props for CardIcon atom.
 */
export interface CardIconProps {
  src: string;
  alt: string;
  className?: string;
}
