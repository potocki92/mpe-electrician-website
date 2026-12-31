"use client";

import { Card } from "@/components/layout/card";
import { cn } from "@/lib/utils";

import { AboutCardProps } from "./types";

export const AboutCard = ({
  iconPath,
  title,
  description,
  index,
  isVisible,
}: AboutCardProps) => {
  const animationDelay = `${index * 200}ms`;

  return (
    <article data-light="card"
      style={{ transitionDelay: animationDelay }}
      className={cn(
        "group transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      )}
    >
      <Card className="p-8 bg-neutral-900/40 border-white/5 hover:border-yellow-500/40 hover:bg-neutral-900/60 shadow-2xl">
        <div className="mb-6 flex items-center gap-4">
          <Card.Icon src={iconPath} alt={title} />
          <Card.Title className="text-white group-hover:text-yellow-500 transition-colors">
            {title}
          </Card.Title>
        </div>

        <Card.Description className="text-white/50">
          {description}
        </Card.Description>
      </Card>
    </article>
  );
};
