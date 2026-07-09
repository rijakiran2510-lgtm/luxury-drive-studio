import { useRef, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Gauge, Fuel, Cog, Eye, ImageOff, MapPin } from "lucide-react";
import type { CarWithImage } from "@/services/carsApi";
import { formatPrice, STATUS_LABELS } from "@/services/carsApi";

interface Props {
  car: CarWithImage;
  onView: (c: CarWithImage) => void;
}

export function CarListingCard({ car, onView }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className="card-tilt group relative overflow-hidden rounded-2xl gradient-border shadow-luxury"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-surface">
          {car.signedImageUrl ? (
            <img
              src={car.signedImageUrl}
              alt={car.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
              <ImageOff className="h-8 w-8" />
              <span className="text-xs">No photo</span>
            </div>
          )}
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
              car.status === "available"
                ? "bg-gradient-accent text-primary-foreground"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            {STATUS_LABELS[car.status]}
          </span>
          {car.category && (
            <span className="absolute right-3 top-3 rounded-full glass px-3 py-1 text-[10px] font-medium text-foreground/90">
              {car.category}
            </span>
          )}
        </div>

        <div className="space-y-4 p-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {car.brand} · {car.year}
            </p>
            <h3 className="mt-1 truncate text-lg font-semibold">{car.title}</h3>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
            <Spec icon={<Gauge className="h-4 w-4" />} value={car.mileage != null ? `${car.mileage.toLocaleString()} km` : "—"} />
            <Spec icon={<Cog className="h-4 w-4" />} value={car.transmission || "—"} />
            <Spec icon={<Fuel className="h-4 w-4" />} value={car.fuel_type || "—"} />
          </div>

          <div className="flex items-end justify-between border-t border-border pt-4">
            <div>
              <p className="text-lg font-semibold text-gradient">{formatPrice(car.price)}</p>
              {car.city && (
                <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {car.city}
                </p>
              )}
            </div>
            <button
              onClick={() => onView(car)}
              className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              <Eye className="h-3.5 w-3.5" /> View
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Spec({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg bg-background/40 py-2">
      <span className="text-primary">{icon}</span>
      <span className="truncate text-[11px] text-foreground/80">{value}</span>
    </div>
  );
}
