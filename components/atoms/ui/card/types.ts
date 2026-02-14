// components/ui/card/atoms/types.ts
import { ReactNode } from "react";

/**
 * Props for CardTitle atom.
 */
export interface CardTitleProps {
  /**
   * Text content for the title.
   */
  children: ReactNode;

  /**
   * Optional class names to extend styling.
   */
  className?: string;
}

/**
 * Props for CardDescription atom.
 */
export interface CardDescriptionProps {
  /**
   * Text content for the description.
   */
  children: ReactNode;

  /**
   * Optional class names to extend styling.
   */
  className?: string;
}

/**
 * Props for CardIcon atom.
 */
export interface CardIconProps {
  /**
   * Path or URL to the icon image.
   */
  src: string;

  /**
   * Alternative text for accessibility.
   */
  alt: string;

  /**
   * Optional class names for styling
   */
  className?: string;
}

/**
 * Props for CardFeature atom (e.g., tags in Services card).
 */
export interface CardFeatureProps {
  /**
   * Text content of the feature/tag.
   */
  children: ReactNode;

  /**
   * Optional class names for styling.
   */
  className?: string;
}