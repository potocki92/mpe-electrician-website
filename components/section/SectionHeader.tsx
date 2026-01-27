import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge: string;
  title: string;
  highlightedWord?: string;
  description?: string;
  className?: string;
}

export const SectionHeader = ({
  badge,
  title,
  highlightedWord,
  description,
  className,
}: SectionHeaderProps) => {
  const parts = highlightedWord ? title.split(highlightedWord) : [title];

  return (
    <div className={cn("text-center mb-12", className)}>
      <span className="inline-block px-4 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-sm text-yellow-500 font-medium mb-4">
        {badge}
      </span>
      <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
        {parts[0]}
        {highlightedWord && (
          <span className="text-yellow-500">{highlightedWord}</span>
        )}
        {parts[1]}
      </h2>
      {description && (
        <p className="text-white/40 max-w-xl mx-auto text-sm md:text-base leading-relaxed mt-4">
          {description}
        </p>
      )}
    </div>
  );
};
