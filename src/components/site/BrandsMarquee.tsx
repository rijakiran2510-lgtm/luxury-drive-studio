const BRANDS = [
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Porsche",
  "Ferrari",
  "Lamborghini",
  "Bentley",
  "Rolls-Royce",
  "McLaren",
  "Maserati",
  "Tesla",
  "Range Rover",
  "Lexus",
  "Aston Martin",
];

export function BrandsMarquee() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section id="brands" className="border-y border-border py-14">
      <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">
        Trusted Luxury Marques
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-14" style={{ ["--marquee-duration" as string]: "42s" }}>
          {row.map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="whitespace-nowrap text-2xl font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground sm:text-3xl"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
