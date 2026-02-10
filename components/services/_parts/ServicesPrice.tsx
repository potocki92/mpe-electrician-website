"use client";
type SerivcePriceProps = {
  from: number;
  to?: number | null;
  unit: string;
};
export const ServicesPrice = ({ from, to, unit }: SerivcePriceProps) => (
  <div itemProp="offers" itemScope itemType="https://schema.org/Offer">
    <meta itemProp="priceCurrency" content="PLN" />
    <span itemProp="price" content={`${from}`} className="text-yellow-500 font-bold whitespace-nowrap">
      {from}
      {to ? ` - ${to}` : ""} zł
      <span className="text-[10px] text-white/30 ml-1 font-normal">
        / {unit}
      </span>
    </span>
  </div>
);
