import { LucideIcon } from "lucide-react";

interface AboutCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
  isVisible: boolean;
}

export const AboutCard = ({
  icon: Icon,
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
    <div className="h-full bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-8 transition-all duration-300 hover:bg-card/70 hover:border-yellow-500/30 hover:shadow-xl hover:shadow-yellow-500/5">
      <div className="mb-6 relative">
        <div className="absolute inset-0 bg-yellow-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative inline-flex items-center justify-center w-16 h-16 bg-yellow-500/10 rounded-xl border border-yellow-500/20 group-hover:border-yellow-500/40 transition-colors">
          <Icon className="w-8 h-8 text-yellow-500" strokeWidth={1.5} />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-white/50 leading-relaxed text-sm">{description}</p>
    </div>
  </article>
);
