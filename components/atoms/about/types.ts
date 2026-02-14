import { React } from "react";

/**
 * Base props containing children.
 */
export interface WithChildren {
    children: ReactNode;
}

/**
 * Props for AboutDescription component.
 */
export interface AboutDescriptionProps extends WithChildren {}

/**
 * Props for AboutTitle component.
 */
export interface AboutTitleProps extends WithChildren {};

/**
 * Props for AboutIcon component.
 */