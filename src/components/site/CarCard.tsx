import { useRef, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Gauge, Fuel, Cog, Heart, Eye } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { formatPrice } from "@/services/vehicleApi";

interface CarCardProps {
  vehicle: Vehicle;
  onView: (v: Vehicle) => void;
}

export function CarCard({ vehicle, onView }: CarCardProps) {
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

  const monthly = Math.round((vehicle.price * 0.85) / 60 / 1000) * 1000;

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
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={vehicle.images[0]}
            alt={vehicle.title}
            loading="lazy"
            width={1280}
            height={800}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />

          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
              vehicle.availability === "Available"
                ? "bg-gradient-accent text-primary-foreground"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            {vehicle.availability}
          </span>
          <span className="absolute right-3 top-3 rounded-full glass px-3 py-1 text-[10px] font-medium text-foreground/90">
            {vehicle.condition}
          </span>

          <button
            aria-label="Add to wishlist"
            className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full glass-strong text-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-primary"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {vehicle.brand} · {vehicle.year}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{vehicle.title}</h3>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
            <Spec icon={<Gauge className="h-4 w-4" />} value={`${vehicle.horsepower} hp`} />
            <Spec icon={<Cog className="h-4 w-4" />} value={vehicle.transmission} />
            <Spec icon={<Fuel className="h-4 w-4" />} value={vehicle.fuelType} />
          </div>

          <div className="flex items-end justify-between border-t border-border pt-4">
            <div>
              <p className="text-lg font-semibold text-gradient">
                {formatPrice(vehicle.price, vehicle.currency)}
              </p>
              <p className="text-[11px] text-muted-foreground">
                Est. {formatPrice(monthly)}/mo
              </p>
            </div>
            <button
              onClick={() => onView(vehicle)}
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
