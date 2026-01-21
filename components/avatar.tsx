"use client";
import Image from "next/image";

export const Avatar = () => {
  return (
    <div>
      <div className="flex items-center gap-2 ">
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
        <div className="text-justify flex flex-col">
          <span className="text-base sm:text-lg font-bold text-foreground tracking-tight">
            MPE
          </span>
          <span className="text-[10px] sm:text-xs text-muted-foreground -mt-1 hidden sm:block">
            Instalacje Elektryczne
          </span>
        </div>
      </div>
    </div>
  );
};
