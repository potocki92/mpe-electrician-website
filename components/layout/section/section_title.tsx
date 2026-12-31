"use client";

import type { SectionTitleProps } from "./types";

const getTitleParts = ({
  children,
  highlightedWord,
}: SectionTitleProps): [string, string] => {
  if (!highlightedWord) {
    return [children, ""];
  }

  const [before = "", after = ""] = children.split(highlightedWord);
  return [before, after];
};

export const SectionTitle = ({
  children,
  highlightedWord,
}: SectionTitleProps) => {
  const [beforeHighlight, afterHighlight] = getTitleParts({
    children,
    highlightedWord,
  });

  return (
    <h2 data-light="heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mt-4 leading-[1.1] max-w-4xl mx-auto">
      {beforeHighlight}
      {highlightedWord && (
        <span className="text-yellow-500 inline-block">{highlightedWord}</span>
      )}
      {afterHighlight}
    </h2>
  );
};
