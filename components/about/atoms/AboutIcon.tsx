"use client"
import Image from "next/image";

interface AboutIconProps {
  src: string;
  alt: string;
}

export const AboutIcon = ({ src, alt }: AboutIconProps) => (
  <div className="relative flex items-center">
    <div className="absolute -inset-2 bg-yellow-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <Image
      src={src}
      alt={alt}
      width={64}
      height={64}
      className="relative object-contain filter brightness-110"
    />
  </div>
);
