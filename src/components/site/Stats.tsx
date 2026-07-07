import { CountUp } from "./CountUp";

const STATS = [
  { end: 8500, suffix: "+", label: "Vehicles Sold" },
  { end: 12000, suffix: "+", label: "Happy Customers" },
  { end: 18, suffix: "", label: "Years of Experience" },
  { end: 40, suffix: "+", label: "Luxury Brands" },
  { end: 24, suffix: "", label: "Service Centers" },
  { end: 9, suffix: "", label: "Countries Served" },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-accent opacity-50" />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-3 lg:grid-cols-6">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-semibold text-gradient sm:text-4xl">
              <CountUp end={s.end} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
