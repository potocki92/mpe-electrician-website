"use client";
import Image from "next/image";

export const Avatar = () => {
  return (
    <div className="flex items-center gap-1 select-none">
      <div className="flex items-center gap-2">
        <div className="absolute inset-0 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div>
          <Image
            src="/images/brand.png"
            alt="MPE"
            width={30}
            height={30}
            className="transition-all duration-300"
          />
        </div>
      </div>

      <div className="flex gap-1.5 items-center">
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
