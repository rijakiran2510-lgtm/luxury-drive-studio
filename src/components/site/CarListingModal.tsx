import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { X, Phone, MessageCircle, Mail, MapPin, User, ImageOff, Lock } from "lucide-react";
import type { CarWithImage } from "@/services/carsApi";
import { formatPrice, STATUS_LABELS } from "@/services/carsApi";
import { useAuth } from "@/hooks/useAuth";

interface Props {
  car: CarWithImage | null;
  onClose: () => void;
}


export function CarListingModal({ car, onClose }: Props) {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (car) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [car, onClose]);

  const specs = car
    ? ([
        ["Brand", car.brand],
        ["Model", car.model],
        ["Year", String(car.year)],
        ["Mileage", car.mileage != null ? `${car.mileage.toLocaleString()} km` : "—"],
        ["Fuel", car.fuel_type || "—"],
        ["Transmission", car.transmission || "—"],
        ["Category", car.category || "—"],
        ["Color", car.color || "—"],
      ] as [string, string][])
    : [];

  return (
    <AnimatePresence>
      {car && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${car.title} details`}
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

            <div className="relative aspect-[16/9] bg-background">
              {car.signedImageUrl ? (
                <img src={car.signedImageUrl} alt={car.title} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                  <ImageOff className="h-10 w-10" />
                  <span className="text-sm">No photo provided</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {car.brand} · {car.year} · {STATUS_LABELS[car.status]}
                </p>
                <h2 className="mt-1 text-3xl font-semibold">{car.title}</h2>
                <p className="mt-1 text-2xl font-semibold text-gradient">{formatPrice(car.price)}</p>
              </div>
            </div>

            <div className="max-h-[55vh] space-y-6 overflow-y-auto p-6">
              {car.description && (
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {car.description}
                </p>
              )}

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {specs.map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-border bg-background/40 p-3">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{k}</p>
                    <p className="mt-1 text-sm font-medium">{v}</p>
                  </div>
                ))}
              </div>

              {isAuthenticated ? (
                <div className="rounded-2xl border border-border bg-background/40 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <User className="h-4 w-4 text-primary" /> {car.contact_name}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <Phone className="h-3 w-3" /> {car.contact_phone}
                    {car.city && (
                      <>
                        <span className="mx-1">·</span>
                        <MapPin className="h-3 w-3" /> {car.city}
                      </>
                    )}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-background/40 p-5 text-center">
                  <Lock className="h-6 w-6 text-primary" />
                  <p className="text-sm font-semibold">Seller contact is hidden</p>
                  <p className="text-xs text-muted-foreground">
                    Sign in to view the seller's name, phone number and contact options.
                  </p>
                  <Link
                    to="/auth"
                    onClick={onClose}
                    className="mt-1 rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                  >
                    Sign in to view
                  </Link>
                </div>
              )}
            </div>

            {isAuthenticated && (
              <div className="grid grid-cols-1 gap-2 border-t border-border p-4 sm:grid-cols-3">
                <a
                  href={`tel:${car.contact_phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-accent py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Phone className="h-4 w-4" /> Call seller
                </a>
                {car.contact_whatsapp && (
                  <a
                    href={`https://wa.me/${car.contact_whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium hover:border-primary"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                )}
                {car.contact_email && (
                  <a
                    href={`mailto:${car.contact_email}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium hover:border-primary"
                  >
                    <Mail className="h-4 w-4" /> Email
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
