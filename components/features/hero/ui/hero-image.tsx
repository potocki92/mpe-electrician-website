import { getImageProps } from "next/image";
import type { HeroImageProps } from "./types";

const pixels={sm:640,md:768,lg:1024,xl:1280,"2xl":1536};

export const HeroImage = ({desktopSrc,mobileSrc,alt,priority=false,opacityClassName="opacity-60 md:opacity-70",breakpoint="md"}:HeroImageProps) => {
  const common={
    alt,fill:true,sizes:"100vw",className:"object-cover "+opacityClassName,
    loading:priority?"eager" as const:"lazy" as const,
    fetchPriority:priority?"high" as const:"auto" as const
  };
  const {props:desktop}=getImageProps({...common,src:desktopSrc});
  const {props:mobile}=getImageProps({...common,src:mobileSrc});
  return <picture>
    <source media={"(min-width: "+pixels[breakpoint]+"px)"} sizes="100vw" srcSet={desktop.srcSet}/>
    <img {...mobile} alt={alt}/>
  </picture>;
};
