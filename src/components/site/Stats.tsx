const STATS = [
  { value: "35+", label: "Years of Experience" },
  { value: "300+", label: "Vehicles Sold" },
  { value: "1000+", label: "Happy Customers" },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-accent opacity-50" />
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-6 sm:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-4xl font-semibold text-gradient sm:text-5xl">{s.value}</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
