function normalizeText(text: string) {
  return text.toLocaleLowerCase("pl").normalize("NFD")
    .replace(/\p{M}/gu, "").replace(/ł/g, "l").replace(/\s+/g, " ").trim();
}

export function createLeadSearch(query: string) {
  const text = normalizeText(query);
  const digits = /^[+\d\s().-]+$/.test(text) ? text.replace(/\D/g, "") : "";
  const phoneQuery = digits.replace(/^(?:0048|48)(?=\d{9}$)/, "");

  return (phone: string | null | undefined, fields: (string | null | undefined)[]) =>
    !text || (!!phoneQuery && (phone ?? "").replace(/\D/g, "").includes(phoneQuery)) ||
    [phone, ...fields].some(value => normalizeText(value ?? "").includes(text));
}
