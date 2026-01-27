type SerivcePriceProps = {
  from: number;
  to?: number | null;
  unit: string;
  isMobile?: boolean;
};
export const ServicesPrice = ({ from, to, unit, isMobile = false }: SerivcePriceProps) => (
  <div className={isMobile ? "text-right shrink-0" : ""}>
    <span className="text-yellow-500 font-bold whitespace-nowrap block">
      {from}{to ? ` - ${to}` : ""} zł
    </span>
    <span className="text-[10px] text-white/30">/ {unit}</span>
  </div>
);