"use client";
export function ServicesHeader() {
  return (
    <div className="text-center mb-12">
      <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium mb-4">
        Cennik
      </span>
      <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
        Cennik <span className="text-yellow-500">Usług</span>
      </h2>
      <p className="text-white/40 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
        Wybierz usługi, które Cię interesują, aby otrzymać darmową wycenę.
        Podane ceny są kwotami orientacyjnymi netto.
      </p>
    </div>
  );
}
