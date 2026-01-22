"use client";
import Image from "next/image";

export const Avatar = () => {
  return (
    <div className="flex items-center gap-1 select-none">
      <div className="flex items-center gap-2">
        <div className="absolute inset-0 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div>
          <Image
            src="/images/logo.png"
            alt="MPE"
            width={40}
            height={40}
            className="transition-all duration-300"
          />
        </div>
      </div>

      <div className="flex gap-1.5 items-center">
        <span className="text-3xl font-extrabold tracking-tight text-primary font-sans">
          MPE
        </span>
        <div className="h-10 w-[1.5px] bg-primary/60 self-center" />

        <div className="flex text-left flex-col leading-[1.1]">
          <span className="uppercase text-xs font-semibold tracking-wide text-shadow-amber-50">
            Instalacje
          </span>
          <span className="uppercase text-xs font-semibold tracking-wide text-primary">
            elektryczne
          </span>
        </div>
      </div>
    </div>
  );
};
