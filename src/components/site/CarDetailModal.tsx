import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, MessageCircle, FileText, MapPin } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { formatPrice } from "@/services/vehicleApi";

interface Props {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export function CarDetailModal({ vehicle, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (vehicle) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [vehicle, onClose]);

  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${vehicle.title} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-md sm:items-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-8 w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-surface shadow-luxury"
          >
            <button
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full glass-strong text-foreground hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9]">
              <img
                src={vehicle.images[0]}
                alt={vehicle.title}
                width={1280}
                height={720}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {vehicle.brand} · {vehicle.year} · {vehicle.condition}
                </p>
                <h2 className="mt-1 text-3xl font-semibold">{vehicle.title}</h2>
                <p className="mt-1 text-2xl font-semibold text-gradient">
                  {formatPrice(vehicle.price, vehicle.currency)}
                </p>
              </div>
            </div>

            <div className="max-h-[55vh] space-y-6 overflow-y-auto p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {vehicle.description}
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Engine", vehicle.engine],
                  ["Power", `${vehicle.horsepower} hp`],
                  ["Torque", `${vehicle.torque} Nm`],
                  ["0-100", `${vehicle.acceleration0to100}s`],
                  ["Top Speed", `${vehicle.topSpeed} km/h`],
                  ["Drivetrain", vehicle.drivetrain],
                  ["Mileage", `${vehicle.mileage.toLocaleString()} km`],
                  ["Fuel", vehicle.fuelType],
                  ["Transmission", vehicle.transmission],
                  ["Exterior", vehicle.exteriorColor],
                  ["Interior", vehicle.interiorColor],
                  ["Warranty", vehicle.warranty ?? "—"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-border bg-background/40 p-3">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {k}
                    </p>
                    <p className="mt-1 text-sm font-medium">{v}</p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  Features
                </h3>
                <div className="flex flex-wrap gap-2">
                  {vehicle.features?.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-border bg-background/40 px-3 py-1.5 text-xs"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-background/40 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <MapPin className="h-4 w-4 text-primary" /> {vehicle.dealer.name}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {vehicle.registrationCity} · {vehicle.dealer.phone}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-border p-4 sm:grid-cols-4">
              <a
                href="#contact"
                onClick={onClose}
                className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-accent py-3 text-sm font-semibold text-primary-foreground sm:col-span-1"
              >
                Test Drive
              </a>
              <a
                href={`tel:${vehicle.dealer.phone.replace(/\s/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium hover:border-primary"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={`https://wa.me/${vehicle.dealer.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium hover:border-primary"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={`mailto:${vehicle.dealer.email}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium hover:border-primary"
              >
                <FileText className="h-4 w-4" /> Quote
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
