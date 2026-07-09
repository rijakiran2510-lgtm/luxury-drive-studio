import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { RotateCcw, AlertTriangle, Car as CarIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { CarListingCard } from "./CarListingCard";
import { CarListingModal } from "./CarListingModal";
import { getAvailableCars, type CarWithImage } from "@/services/carsApi";

export function Inventory() {
  const [active, setActive] = useState<CarWithImage | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["cars", "available"],
    queryFn: getAvailableCars,
  });

  return (
    <section id="inventory" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Marketplace"
        title="Cars for"
        highlight="Sale"
        description="Live listings posted directly by our community of sellers. Contact them and deal directly."
      />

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
            <p className="text-muted-foreground">Something went wrong loading listings.</p>
            <button
              onClick={() => refetch()}
              className="flex items-center gap-2 rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <RotateCcw className="h-4 w-4" /> Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && (data?.length ?? 0) === 0 && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-surface/60 py-20 text-center">
            <CarIcon className="h-9 w-9 text-muted-foreground" />
            <p className="text-lg font-semibold">No cars listed yet</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Be the first to post — sign in and add your car from your dashboard.
            </p>
          </div>
        )}

        {!isLoading && !isError && (data?.length ?? 0) > 0 && (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data!.map((car) => (
              <CarListingCard key={car.id} car={car} onView={setActive} />
            ))}
          </motion.div>
        )}
      </div>

      <CarListingModal car={active} onClose={() => setActive(null)} />
    </section>
  );
}
