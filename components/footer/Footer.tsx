"use client"
import { FooterLayout } from "@/components/footer";
import {
  FooterBottomBar,
  FooterBrandInfo,
  FooterContactSection,
  FooterServicesSection,
} from "@/components/footer/organisms";

export function Footer() {
  return (
    <FooterLayout
      brand={<FooterBrandInfo />}
      contact={<FooterContactSection />}
      services={<FooterServicesSection />}
      bottomBar={<FooterBottomBar />}
    />
  );
}
