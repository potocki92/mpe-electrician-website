"use client"
import {
  AboutDescription,
  AboutIcon,
  AboutTitle,
} from "@/components/about/atoms";

interface AboutCardProps {
  iconPath: string;
  title: string;
  description: string;
  index: number;
  isVisible: boolean;
}

export const AboutCard = ({
  iconPath,
  title,
  description,
  index,
  isVisible,
}: AboutCardProps) => {
  const animationDelay = `${index * 200}ms`;

  return (
    <article
      style={{ transitionDelay: animationDelay }}
      className={`group transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="h-full bg-neutral-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-8 transition-all duration-500 hover:border-yellow-500/40 hover:bg-neutral-900/60 shadow-2xl">
        <div className="mb-6 flex items-center gap-4">
          <AboutIcon src={iconPath} alt={title} />
          <AboutTitle>{title}</AboutTitle>
        </div>
        <AboutDescription>{description}</AboutDescription>
      </div>
    </article>
  );
};
