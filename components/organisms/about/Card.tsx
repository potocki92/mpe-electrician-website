"use client";

import {
  CardDescription,
  CardIcon,
  CardTitle,
} from "@/components/atoms/ui/card";
import { Card } from "@/components/molecules/ui/card";
import { cn } from "@/lib/utils";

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
      className={cn(
        "group transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      )}
    >
      <Card className="p-8 bg-neutral-900/40 border-white/5 hover:border-yellow-500/40 hover:bg-neutral-900/60 shadow-2xl">
        <div className="mb-6 flex items-center gap-4">
          <CardIcon src={iconPath} alt={title} />
          <CardTitle className="text-white group-hover:text-yellow-500 transition-colors">
            {title}
          </CardTitle>
        </div>

        <CardDescription className="text-white/50">
          {description}
        </CardDescription>
      </Card>
    </article>
  );
};
