import { LucideIcon } from "lucide-react";
import Image from "next/image";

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
}: AboutCardProps) => (
  <article
    className={`group transition-all duration-700 delay-[${index * 200}ms] ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`}
  >
    <div className="h-full bg-neutral-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-8 transition-all duration-500 hover:border-yellow-500/40 hover:bg-neutral-900/60 shadow-2xl">
      <div className="mb-6 relative">
        <div className="absolute -inset-2 bg-yellow-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center rounded-2xl group-hover:border-yellow-500/50 transition-all duration-500">
          <Image
            src={iconPath}
            alt={title}
            width={64}
            height={64}
            className="object-contain filter brightness-110"
          />
          <h3 className="text-xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-500 transition-colors">
            {title}
          </h3>
        </div>
      </div>
      <p className="text-white/50 leading-relaxed text-sm">{description}</p>
    </div>
  </article>
);
