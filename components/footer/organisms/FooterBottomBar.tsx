"use client"
import { FooterAdmin, FooterCopy } from "@/components/footer/atoms";

export const FooterBottomBar = () => (
  <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
    <FooterCopy />
    <FooterAdmin />
  </div>
);
