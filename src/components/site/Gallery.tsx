import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import car1 from "@/assets/cars/car-1.jpg";
import car2 from "@/assets/cars/car-2.jpg";
import car3 from "@/assets/cars/car-3.jpg";
import car4 from "@/assets/cars/car-4.jpg";
import car5 from "@/assets/cars/car-5.jpg";
import car6 from "@/assets/cars/car-6.jpg";

const IMAGES = [car5, car1, car2, car4, car3, car6];

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        center
        eyebrow="Gallery"
        title="Inside the"
        highlight="Showroom"
      />
      <div className="mt-12 columns-2 gap-4 [column-fill:_balance] md:columns-3">
        {IMAGES.map((src, i) => (
          <motion.button
            key={i}
            onClick={() => setOpen(src)}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="group mb-4 block w-full overflow-hidden rounded-2xl border border-border"
          >
            <img
              src={src}
              alt={`Showroom vehicle ${i + 1}`}
              loading="lazy"
              width={1280}
              height={800}
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                i % 4 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
              }`}
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 p-6 backdrop-blur-lg"
          >
            <button
              aria-label="Close"
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full glass-strong"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={open}
              alt="Enlarged view"
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-luxury"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
