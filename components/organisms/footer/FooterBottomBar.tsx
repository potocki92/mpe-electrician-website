"use client";

import { FooterAdmin, FooterCopy } from "../atoms";
import type { FooterBottomBarProps } from "./types";

/**
 * FooterBottomBar
 *
 * Organism combining FooterCopy and FooterAdmin in a bottom bar layout.
 */
export const FooterBottomBar = ({}: FooterBottomBarProps) => (
  <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
    <FooterCopy />
    <FooterAdmin />
  </div>
);