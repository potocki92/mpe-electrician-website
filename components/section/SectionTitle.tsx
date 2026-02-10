"use client";
export const SectionTitle = ({
  children,
  highlightedWord,
}: {
  children: string;
  highlightedWord?: string;
}) => {
  const parts = highlightedWord ? children.split(highlightedWord) : [children];
  return (
    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mt-4 leading-[1.1] max-w-4xl mx-auto">
      {parts[0]}
      {highlightedWord && (
        <span className="text-yellow-500 inline-block">{highlightedWord}</span>
      )}
      {parts[1]}
    </h2>
  );
};
