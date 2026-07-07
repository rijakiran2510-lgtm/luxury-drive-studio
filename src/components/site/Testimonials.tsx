import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const REVIEWS = [
  {
    name: "Hamza Sheikh",
    city: "Lahore",
    vehicle: "Obsidian GT Coupe",
    rating: 5,
    text: "From the inspection report to doorstep delivery, the entire process felt like a private members' club. Truly the finest car-buying experience in Pakistan.",
  },
  {
    name: "Ayesha Malik",
    city: "Islamabad",
    vehicle: "Lumina EV Sedan",
    rating: 5,
    text: "I was nervous buying an EV, but their concierge walked me through everything. Transparent pricing, zero pressure, and an immaculate car.",
  },
  {
    name: "Usman Tariq",
    city: "Karachi",
    vehicle: "Everest Prestige SUV",
    rating: 5,
    text: "The 200-point inspection gave me total confidence. Financing was approved in a day. This is how luxury retail should feel.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const active = REVIEWS[i];
  const go = (dir: number) => setI((p) => (p + dir + REVIEWS.length) % REVIEWS.length);

  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center">
      <SectionHeading
        center
        eyebrow="Testimonials"
        title="Words From Our"
        highlight="Clients"
      />
      <div className="relative mt-12 rounded-3xl glass p-8 sm:p-12">
        <Quote className="mx-auto h-10 w-10 text-primary/50" />
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <p className="mt-6 font-serif-italic text-xl leading-relaxed text-foreground/90 sm:text-2xl">
              “{active.text}”
            </p>
            <div className="mt-6 flex items-center justify-center gap-1">
              {Array.from({ length: active.rating }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="mt-4 font-semibold">{active.name}</p>
            <p className="text-sm text-muted-foreground">
              {active.city} · {active.vehicle}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((_, d) => (
              <button
                key={d}
                onClick={() => setI(d)}
                aria-label={`Go to testimonial ${d + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  d === i ? "w-6 bg-gradient-accent" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
