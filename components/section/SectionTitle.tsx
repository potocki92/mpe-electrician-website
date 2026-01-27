export const SectionTitle = ({
  children,
  highlightedWord,
}: {
  children: string;
  highlightedWord?: string;
}) => {
  const parts = highlightedWord ? children.split(highlightedWord) : [children];
  return (
    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mt-4">
      {parts[0]}
      {highlightedWord && (
        <span className="text-yellow-500">{highlightedWord}</span>
      )}
      {parts[1]}
    </h2>
  );
};