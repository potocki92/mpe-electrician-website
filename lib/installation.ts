import { decimal, line, total, type Item } from "./work";
export const groups = [
  "Robocizna",
  "Przewody",
  "Puszki",
  "Osprzęt",
  "Zabezpieczenia",
  "Rozdzielnice",
  "Inne",
];
export const units = ["pkt", "m²", "m", "szt.", "godz.", "kpl.", "usł."];
export type Product = {
  id: string;
  name: string;
  unit: string;
  category: string;
  purchase: number;
  margin: number;
  rate: number;
};
export type Part = { product: Product; quantity: string };
export function selling(p: Product) {
  if (p.category === "Robocizna") return p.rate;
  if (!Number.isInteger(p.margin) || p.margin < 0 || p.margin >= 10000)
    return NaN;
  return Math.round((p.purchase * 10000) / (10000 - p.margin));
}
export function calculate(parts: Part[]) {
  if (!parts.length || parts.length > 60)
    throw Error("Wybierz od 1 do 60 pozycji.");
  const items: Item[] = [],
    item_costs: (number | null)[] = [];
  let purchase = 0,
    labor = 0;
  for (const { product: p, quantity } of parts) {
    const qty = decimal(quantity),
      price = selling(p);
    if (
      !(qty > 0 && qty <= 10000000) ||
      (["szt.", "pkt", "kpl."].includes(p.unit) && qty % 100 !== 0)
    )
      throw Error(
        "Sprawdź ilość w pozycji „" +
          p.name +
          "”. Punkty, sztuki i komplety podaj w całości.",
      );
    if (!(price > 0 && price <= 100000000))
      throw Error("Sprawdź cenę pozycji „" + p.name + "”.");
    const item = { name: p.name, unit: p.unit, qty, price };
    const amount = line(item);
    if (!amount) throw Error("Wartość pozycji musi wynosić przynajmniej 1 gr.");
    items.push(item);
    if (p.category === "Robocizna") {
      labor += amount;
      item_costs.push(null);
    } else {
      const cost = line({ ...item, price: p.purchase });
      if (cost > 999999999)
        throw Error(
          "Koszt pozycji przekracza limit wyceny. Podziel ją na mniejsze części.",
        );
      item_costs.push(cost);
      purchase += cost;
    }
  }
  const gross = total(items);
  return {
    items,
    item_costs,
    gross,
    labor,
    purchase,
    materials: gross - labor,
    spread: gross - labor - purchase,
  };
}
