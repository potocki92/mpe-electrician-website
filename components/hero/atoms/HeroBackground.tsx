"use client"
import Image from "next/image";

export const HeroBackground = () => (
  <div className="absolute inset-0 -z-10 bg-zinc-900">
    <picture>
      <source media="(min-width: 768px)" srcSet="/images/hero-tools-bg.webp" />
      <Image
        src="/images/hero-tools-bg-mobile.webp"
        alt="Profesjonalny elektryk Jelenia Góra - instalacje elektryczne"
        fill
        sizes="100vw"
        className="object-cover opacity-60 md:opacity-70"
        priority
      />
    </picture>
    <div className="absolute inset-0 bg-black/60 md:bg-transparent md:bg-linear-to-r md:from-black/80 md:to-transparent" />
  </div>
);
