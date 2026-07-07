import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { SlidersHorizontal, RotateCcw, AlertTriangle } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { CarCard } from "./CarCard";
import { CarDetailModal } from "./CarDetailModal";
import { getVehicles } from "@/services/vehicleApi";
import type { Vehicle } from "@/data/vehicles";

const CATEGORIES = ["All", "Sports", "Sedan", "SUV", "Electric", "Supercar", "Executive"];
const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "priceLow", label: "Price: Low → High" },
  { key: "priceHigh", label: "Price: High → Low" },
  { key: "newest", label: "Newest" },
] as const;

export function Inventory() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("featured");
  const [active, setActive] = useState<Vehicle | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["vehicles", category],
    queryFn: () => getVehicles({ category }),
  });

  const sorted = useMemo(() => {
    const list = [...(data ?? [])];
    switch (sort) {
      case "priceLow":
        return list.sort((a, b) => a.price - b.price);
      case "priceHigh":
        return list.sort((a, b) => b.price - a.price);
      case "newest":
        return list.sort((a, b) => b.year - a.year);
      default:
        return list;
    }
  }, [data, sort]);

  return (
    <section id="inventory" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Inventory"
          title="Explore the"
          highlight="Collection"
          description="Every vehicle is inspected across 200+ checkpoints and verified before it reaches our showroom floor."
        />
        <div className="flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-2 text-sm">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="bg-transparent outline-none"
            aria-label="Sort vehicles"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key} className="bg-surface">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter chips */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              category === c
                ? "bg-gradient-accent text-primary-foreground"
                : "border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* States */}
      <div className="mt-10">
        {isLoading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border">
                <div className="aspect-[16/10] skeleton-shimmer" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-1/2 rounded skeleton-shimmer" />
                  <div className="h-8 rounded skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface/60 py-16 text-center">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            <p className="text-muted-foreground">Something went wrong loading vehicles.</p>
            <button
              onClick={() => refetch()}
              className="flex items-center gap-2 rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <RotateCcw className="h-4 w-4" /> Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && sorted.length === 0 && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface/60 py-16 text-center">
            <p className="text-lg font-semibold">No vehicles match your filters</p>
            <p className="text-sm text-muted-foreground">Try a different category to see more.</p>
            <button
              onClick={() => setCategory("All")}
              className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary"
            >
              <RotateCcw className="h-4 w-4" /> Reset filters
            </button>
          </div>
        )}

        {!isLoading && !isError && sorted.length > 0 && (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((v) => (
              <CarCard key={v.id} vehicle={v} onView={setActive} />
            ))}
          </motion.div>
        )}
      </div>

      <CarDetailModal vehicle={active} onClose={() => setActive(null)} />
    </section>
  );
}
